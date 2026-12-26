// Read-only proof of the actual APK package signature and AAB JAR signing.
// Use only the pinned official Google apksig JAR (see evidence).
import com.android.apksig.ApkVerifier;
import java.io.File;
import java.io.InputStream;
import java.nio.file.Path;
import java.security.CodeSigner;
import java.security.MessageDigest;
import java.security.cert.Certificate;
import java.util.*;
import java.util.jar.*;

class AndroidReleaseSignature {
    static String sha256(Certificate certificate) throws Exception {
        return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(certificate.getEncoded()));
    }
    static boolean signingMetadata(String name) {
        String n = name.toUpperCase(Locale.ROOT);
        if (n.equals("META-INF/MANIFEST.MF")) return true;
        if (!n.startsWith("META-INF/")) return false;
        String leaf=n.substring("META-INF/".length());
        return !leaf.contains("/") && (leaf.endsWith(".SF") || leaf.endsWith(".RSA") ||
            leaf.endsWith(".DSA") || leaf.endsWith(".EC") || leaf.startsWith("SIG-"));
    }
    public static void main(String[] args) throws Exception {
        if(args.length!=2) throw new IllegalArgumentException("APK and AAB paths required");
        ApkVerifier.Result result=new ApkVerifier.Builder(new File(args[0])).build().verify();
        Set<String> apkSigners=new TreeSet<>();
        for (Certificate c:result.getSignerCertificates()) apkSigners.add(sha256(c));
        if(!result.isVerified() || apkSigners.size()!=1) throw new SecurityException("APK signature not verified / signer ambiguous");
        Set<String> aabSigners=new TreeSet<>();
        int signed=0,unsigned=0;
        // JarFile verification is lazy: read every payload byte before
        // asking the code signers. Do not extract or execute any entry.
        try(JarFile jar=new JarFile(Path.of(args[1]).toFile(),true)) {
            Set<String> seen=new HashSet<>();
            Enumeration<JarEntry> entries=jar.entries();
            byte[] buf=new byte[1024*1024];
            while(entries.hasMoreElements()) {
                JarEntry entry=entries.nextElement();
                if(!seen.add(entry.getName())) throw new SecurityException("duplicate JAR entry");
                if(entry.isDirectory() || signingMetadata(entry.getName())) continue;
                try(InputStream in=jar.getInputStream(entry)) { while(in.read(buf)!=-1){} }
                CodeSigner[] signers=entry.getCodeSigners();
                if(signers==null || signers.length==0){unsigned++;continue;}
                signed++;
                Set<String> leaf=new TreeSet<>();
                for(CodeSigner signer:signers) leaf.add(sha256(signer.getSignerCertPath().getCertificates().get(0)));
                if(!leaf.equals(apkSigners)) throw new SecurityException("AAB signer mismatch");
                aabSigners.addAll(leaf);
            }
        }
        if(unsigned!=0 || signed==0 || !aabSigners.equals(apkSigners)) throw new SecurityException("AAB contains unsigned/mismatched data");
        System.out.printf(Locale.ROOT,
            "{\"apk_verified\":true,\"apk_v1\":%s,\"apk_v2\":%s,\"apk_v3\":%s,\"apk_warning_count\":%d,\"aab_signed_entries\":%d,\"aab_unsigned_entries\":%d,\"same_certificate\":true,\"certificate_sha256\":\"%s\"}%n",
            result.isVerifiedUsingV1Scheme(),result.isVerifiedUsingV2Scheme(),result.isVerifiedUsingV3Scheme(),
            result.getWarnings().size(),signed,unsigned,apkSigners.iterator().next());
    }
}
