/* 384 · Walking corner transitions. ACCAD Open Motion Project, Ohio State.
   https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   CC BY 3.0 https://creativecommons.org/licenses/by/3.0/
   Male1_B10_WalkTurnLeft45 and Male1_B13_WalkTurnRight45 from the workshop.
   Retargeted, heading removed, phase aligned. No yaw, speed or input writes. */
const YON384={
 clips:/*CLIP384*/{"walk_turn_l45":{"n":43,"first":54,"raw":"MQAg+hr/skhmB/UJnWhJIPb8fwHQe0/v6fwLAtl+X/zT/HMB5n8pMhL8sfh3dR/rjQUrBgJ+aYMt/3QT8hVhh6r+59VH+Hkg6hwZ9vp3+hJi4FIHWnqpozL5GP1UWEHFeAfeBkRxjQ/Q/lG3MmjS7Bf7Z0E7bOwa2hSs9xp7bylD430FhHU7FeUqaT77ZFsX5dFrwphjUAJACLOgA1WOAnz4y1+FVA0AGvoa/6ZI7wcdCMVoUCD+/HECyntZ7xP9EgPWfmf80/xuAuJ/FDNR/M/3BXVh6ogFEgfWfZKD2/xJFOQVIYeC/UPWCvsPJjgc2/Ridk0TpuB8Bmp6WKQh+T/+EFmFwxUHPgdZcDkNyv4jtrBnCe/H+pVBeWyCF7EUfPa+e5MoROPqBNh1FhZLLB4+X2RcF+TRa8KYY1QCLAjAoBRVUAKz9zVfHVX//7P6Gv+NSA4JpQXoaEgg9vyOA8V7U+8y/UcEzX5h/MP8kwPbf7ozrfxS+Md0B+oVBaYG0X34gin7CxXdEASHSfuA1sr+nDa9Gf/w3W9ZFOzguQZNegWqnvmIAJpeBMDqBhsHaW4PCUT/1LXrZ/XwKfo3QfNsIBN2FMD0Y3whKDTjmwT+dU8XTi6uPXRjSBcE0mTCp2N5AscHjqDkVCkCIPcMXz1V9/8r+xr/aUiCCvsD8mhDIAH9gAS/e1HvYP1MBcR+XvzH/I0E03/bM3n86PewdAzqZAX/Bsp9rYLd+NoU0Q04h2z5MdbUAdw7Nxn58ENtKhZB4VoHCXpfrQT6qgCRYU281gbGBjNsxQYnAOa0bWfS8ET6WkBybagNAhSu9Cx9Zige420E43WlGHkwKT1rYjEXKNJbwrhjhgK4B12grlQ8Alj3VF/yVOX/sPsa/0VI0QvQAvFoZSBD/UcFsHt678P9GwbCfoT8Bv1cBc1/aDOr+/n2y3Qk6mAGuQe4fR6CJfg2FB8IhYdg+NrVtAV/P+kYsPFca5YXl+GBB9h5i64p+sD/jmI2uKQGjAaPaXgFpQGZs4lmIvKF+4lAkm21CNwTz/SmfX0nguOSBEl24BlyMqM8bWEbF0bSUsLFY2MCMghWoJtUMAJK9+leaFXc/0P8Gv9vSKQK5AH5aHwgIP5LBa57ke+z/gAGyn6b/On9ZgXSfw0zO/oJ+PZ0NOp/B14Gvn3ngW/6OBXzAC2HEvlX1ycJbEJaGLTxtWmbGNvhawe2ebqxF/rh/hhldrRwBlgG72bkA6oDabNqZvDzbv2RP2luageDFCr0kX3zJVzkawXzdnIaYTNiPPFgCRdf0krCz2NJAqUII6BXVDICPPclXyRV2f+f/Br/rEh4CEYBBGl9IAb/3gS1e4/vnv9rBdJ+mvzZ/v0E2X8DM3/5+ffvdD3qOghBBrV9NILR/QQXHvuehtj6bNmVC2NBTxh08VNqihkJ4skGmnkOtLv5Ev7SZoexIQZjBrtkowGNBYmze2Yz9KP+LT+vbq4IfRXw8019IyUP5RcGVneZGqAzUTzQYOoWjtI9wuRjTQKiCBGgQ1RzAkj4Hl9EVdj/wvwa/+BIIwb+/wxpeSDS/2AEu3uJ72oAxgTYfpX8sP+CBN9/HTOz+Yv48XQ16uUHvgXAfc+C7f+XGZX4JIZ0/ArcEw8cNWsatvPBcIcZE+IKBqd5HbNU+eT7B2aprtgFYgZyYhX9LwdcszlmnvZJ/+Q+FW9cCtsWF/TyfCEk/+XLBtB3vRrYMz88s2C5FtfSKMIDZHwC8gcroHBUgwKH+CZfQFXd/5T8Gv/+SGkEK/4JaYQgcQAdBLp7lO8NAWYE3H6f/FUAQAThf58ygvr4+Dl1WOr9BowF1n1og3EA+RtB9/yFcP2b3lETISbGHBr3anYmGPDhEAXyeZS0jvmD+QNnf6yOBXoGoWDy+ScIx7KSZVr6x/+JPopvVgsXGHn0qnzQIhDnnwdheM0a8DM3PKdgjhYa0xfCIWRjAicIZ6CwVHUCSvgpXzhV7f8F/Br/DkksA4b8/2iPIM0A7wO4e6DvagEnBN5+q/y2ABQE4399Meb7PPi3deHqxgWdBu9944PGAPQd/fblhev9suAfFjIaiB6k+El5TBj54XYE83mOvxj52/gkbk2qNAWlBrJeKvgFCFWyH2XK/JP/sj6Lb+0JrBhV9Kh8nCK0594HjnjzGi00JjyGYHUWQtMMwjJkVgJUCGigrVRkAhr49F5vVfP/zvoa/xpJtAF9+ulonSBZAZYDtnuv7/YBtAPifrn8SAG8A+V/lzEH/Wf5x3Xu6moEvAULfp2E+wFFIFT1nIXe/Szj1xecFLUft/bueRYcheI7BTx5P8Uu+JX5Q3ErpuwEVwbTWg33TAcesupkOf5B/20+uW+/BrQYW/TefDUjN+hrCHJ4OhugNAc8R2BjFmDTBMI+ZGgCLQg/oIJUXALm9zJfJVXt/0X6Gv8dSSoA5/jSaJggrAESA7p7qO8+AhkD5H6z/KIBNwPnfzkyUf7L+6V1ZeqcArQDFH41hWQCeyJ/9YiFwP575RAaDxMbIEL19XnEHtXiOQWpeGzGufct+t5xyKOfBDEGbVj+9W0G0rGlZAf/W/6xPSJw3QSFGB31D30DJLDoWQk7eGUb5jT0OyBgZhZa0wTCOmRkAioIXKCjVGACzPemX6FU4f9b+hr/E0l2/g352WiAIIkBHALGe4vv9QEUAud+mPyFATkC7H+YMd3/if79dZfqeABlAS9+doV1AvcjyvddhSMBquZ3GnoTph/C9iJ6VSMt410EhXcRxWH4Y/kscTymQASMBuhadPU1BaGySGUf/9b8GD7hb10Elxgu9RJ9pSSy6JMJBnhAG6c0BTxDYHsWONMLwitkWgJpCCagYFRlAsj3+V9CVPf/Cvsa//lIMvzf+eloVSCZAakA1XtZ79MBfgDlfmn8oQG6AO9/wTGAAUv/63W06rT+CQEzfs6FsAO5JTX8YoQ/BMvnThaaEz4fYvdEercvWeT6A3Bz68Hs+O74fG/8qd0D6gZ0Xor25gOCtNtmeP0Y+wxArm7gBK8YRPUKfbwlPOhbCZx3vhrQMzw8uGCdFgLTGMITZGQCkwian7tTZALE9/RfRlQeAOH7Gv/nSPj6vvr0aDoggQGs/917Ou+WAW//4n5M/I8BtP/vf1wyLANs/Zp1j+qF/UADH34LhgUFhyZhAIqDCwZF6B0R6RPuHs72QHrCOEPlHgR9b1W+I/kE+W5tQq/+A8sGAWMF+VkCArYvaLf7o/kAQmZtKAaqGPH09XyBJrnn8QhLd/UZkTKUPGFhxxa90ifC9GNyAoQIWp9yU2YC6PenX6FUMQCW/Br/6kgf+5b7/mgkIBoBV//jeyLvGgEi/99+NfwnAVr/739sM6sEPPr6dDHq2vy4Buh99YVxBRUmBAPygpoFwOcoC+UUmh5b9iN6gD9c5mkFAGxSu0j5K/mWa9qt+wNWBt9hlPzEAJO2yGjJ+7v41kLWbO4GDBgW9Q19KiZ350EIZndLGYIx2zzsYfYWdNI5wtNjYgK1CGmff1NGAlv3wF94VC8AUf0a/wFJvPxY/Q1pEyBzAEn/6XsO72MAKv/efiL8fABH/+9/CjW+BDj5MnR56Rf9vwe6fWaFHwXoIwkG5YKCA4PlJgQgFj8eZfYCespCPefZCPpp27d2+Vj5UWlvr8IEawQ/Y6kBq/+etttod/p6+H9DWmxQCs8XrvXqfL0lN+cBCIB3HBiXL1M94GIhFzPSSsK2YzoC+wjhnwRUUwKU97Rfi1QWANH9Gv8SSdz/zP8XaRQgjv+l/+l7EO93/63/3n4j/I3/n//wf6418QOf99Nz2ehF/hkJi315hCkEFyC/CKyDzACc4dr+uRflHYb2znnyP+Xmuww/a2C0o/mO+d5m7K0YBisCAWIRBhL/P7ZuaN73wfjUQp5sYRA4GAn2NnxTJt7mLwg7d3oW9SzuPRtkPxcE0lbCoWM/AogImKDeVGgC0vf2X0ZUEgD8/Rr/A0kPA1ECD2kOIOD+AgDqewnvyP4qANx+HfzX/vn/73+hNhsCz/dxc2LoCQB1CIR9qYNBAyUc9ArEhDf/nt1L/CIZmx2W9pl5hDhy5YMOyW6Mscn5v/nAZCeuhAcmAR1iZApU/0+2I2ip9YH5FkLvbJ4VaBji9nB7uyav5q8IBnckFc8qYz4NZVYX4dFgwpFjOQJ2COKgNFVSAnH3FmAYVAsA2/0a/8lIjQYkBudoByBB/jcA6XsC7yP+egDZfhb8Mf4sAOx/1zjZ/uz4dXJw5/wChgZpfeeCkgIUF+0NTIbn/rHYBftIGmUd7PZveeQq6+LDDhp0ia7w+fr5W2JOrSkJRAFCYQ4O6QCUtuVnEvL1+lFCeGxDHfYYB/nieSknVebPCMx2rxN1KNk+BmZnF8bRaMKFY1ACLQjWoCxVRgJa98NfdFQIAJj9Gv92SJEJAQmwaAYgA/6bAOh7Ae/t/e8A2H4V/O79kADrf606xfsV+GZxjuY8BnYGH32SgkcB7RIKEaWH/P6a1F/8FBs9HQH3TXkRGTfgvAzCeJSr+fln+ttfvrpVCoEBImvOENEC0LaeZ8Lt2vzuQSNsCyRIGRX7FniiJ9/lygiLdoQSliYyP8Bmbxe80WzCgmN1AsMHs6AOVWoC3/ftX1FUCwBd/Br/QkgGC5QKimj7H/793QDre/Xu8f04AdZ+Cvzo/dUA6n/FOtX5/vYucenmbAjyBgp9ZIKqAdsQ1xFqiMn+lNLX+9IfWxxC9B54aBEt3+IL6Hlcp4T53vsEXFrCrQrKAaZvuRJABNi2QmdI6/v9b0EFbF4mBBmG+3B33Ced5QUJZHY7EiAmSD/rZnQXttFvwoBjVgIPCOigRFVyAgH46V9ZVBUAhPsa/xpIAQz6C2NoDCD4/TQB5nsI7/b9lgHXfhv83/0uAep/eTrO96r2LnHu5nIKuQbnfJiCFwEyD5oUCYmu/hLR2fqIIeMbc/KSd4MQB98rDPd5w6T1+Gj9dVkRxKEKAgKUcKoTtQVitq9mpOpb/11AjmzOJZwYf/uzdwAoi+V/CUt20BISJyM/jGZtF8LRbsKGYw8C3QgmoXZVSgJj991fWFQaAC/7Gv/7R7kM3wxIaC0gp/2CAdt7L++q/fcB2n5A/In9fAHpf146T/ec9RtxYuYtC6gHrHz9gn//+A2rF3CJDP/rz2L8PCKyG9fxWXfAEDffSgz4eUClmPi8/vNZM8OGCvABH3C1EnQGobb+ZvPraAC0PzFthSEDGCL7E3lTJ5zlNwmOdkQUZCm4Pp5lahfI0W3CiWPmAboJkqC5VDEC5/YjYPxTAgCZ+xr/4EdlDQsMXmgyIHv9IwLWezXvkP2rAtd+RvxX/SEC5X/jOrT3KPS5cA7mNgsjCYF804JL/gQOsBZ/iTj+rM8Q/9EpgRpU79p0ExKO398M0HmUp2/40gA7XCTAhwqKAWpuzg+sBla2QmeG7FYAiT9lbdAZ8xa7+Rd7GCdu5XUIpnYwFnEsEj5QZGcX0NFswo1jCwJrCT6gYlQ8Agn3O2DjU+D/9fsa/2hHChD4Cm9oNiA3/XQDzHs+73X9IgTNfk38B/16A9x/bjuN9hH1cHDP5RgM6gd0fCiCePucDCgTN4pW/B7OwgIoNEoZ9e2vcMoUGuDXDWp5RKsA+T0Cp19Ou5gK2QB6a1oMfAf0tK1m9eutAHY/VW0vDuMUfPhBff4mFeUcCKF23xjCMA09SWJPF/XRZMKeY14CLAiBoM1UVwKU9+RfVFTh/zL8Gv8UR7gRaQpyaE0gYv17BL97W+/I/TkFyH5o/Cv9igTVf8c7+PMH+EFweuXEDVkEYnyMgZD5VAvrDsWKzvsxzWwGtjoGGYjvuG0NF5jgDQ4ceQeuu/lrARhizbaPCk4Ad2iWCtUI+7MMZl/rRgIqPvJtNQb2Eqz4OH7TJvzk2AicdvgaLjQoPINgIBdA0lPCwWOKAncHt6AZVXgCG/jkX2FU4/99/Br/NkcgEQMKfmhzINb9wQS0e4XvUP51Bc1+kPyh/dYE1n+2OsXyIfiwcObl3Q4BBFt874Ch+pILoAiiimv85s08CahBWxg88R5qExjm4E8O9ngPrVf6qf9TYZKzoAq9/x9mWggrCr+z9WWw7MMDFj2/busDdRIL+Wh+MiY+5WkJ03YTHP41pTuDXwMXatJIwtRjkQJlB66gEFVmAsr3+l9BVNv/B/0a/7lHgA6XCZRovSDq/nQEp3vW73H/+wTfft78wP6PBN9/kTaI8eT2g3Ki50cQOQV9fL2AeP1vDQUB8ola/hrQMgz4RPsXnvSBaLUYN+EbDvB4mrDa+qj8NWQ0sIMKav+FY1EErwyFtIBmcu8tBkc9+m6MBH8TFvgsfhYk+eWaCaF31xw/N0Q7zF7zFn7SQcLdY5UCfgdooL9URgJu94dfulTj/2H9Gv80SI4Llgi0aPUgBgAQBJ17E/CXAGcE7H4Y/ef/MATlf6gz0fBC9rZz7OgMEekFmXwcgQgAMhCe+yuJfgDo0hwPVEFxGH33/Gp8GXrhHg30eAyxDvsx+nRkAK0fCoT/6WBTACUPNrXDZgzy2gcqPrxuNAYZFef2xH1SIo3mZQlKeEUd7TcLO2he0Rax0jPC82NwAvUHdKDDVDECUPfmXm1V6P9//Rr/gEhVCXYHzmgIIWoA0wOaeyfw+wAXBPF+LP1QAPQD5380M7Txv/X7c17pTRCfBr98kYGIAZ4SDPm/iCwCRdUzEuM4yBlp+YdvRBmT4W0LMnnnsA375PhCZLyqegkmAP1eePwCEGa0+mVA9MkHUz7obgwIiRZ09mB96SHk5hIJgHhBHeE3DTtvXqAW/tIgwhZkWwICCOCgPFVFArH3q163VQAAaf0a/6pI6wcLBuZoLSGKALgDkHtR8BoB9QP3flP9cgDZA+l/EjMN8zb2PXQo6dwOiQbkfPSBRAKcFO33sYhEA0rX6RUTK+sbUfspdYIYkeFzCYV5DrLl+u73E2WTqLoI9gATXaX5fA8GtKRl8fa8BwU94m8WCF0Xg/Y6feYhdedUCZp4RR3oNws7a15kFlvTCcI+ZGcCDgh+oMxUcQIu+E1fDVUCABz9Gv/KSLEGOwT9aGghrACOA4J7k/A4AcMDAH+S/ZYArwPrf7Awz/Qw94R1BOrXDCwGSX1RgqACxhYx+JKIrANy2eQYEB0IHrT76HiwGJ/hEQiZeWq8u/k1+D1spaYHCKUBR1ul9yUOvLN5ZYH5YQc4PIRwmwfCF672Mn0qIvvnDAqTeE0d9jcIO2JePRaZ0/rBWWRzAvkHV6ChVIUCYvimX61UAgD8+xr/5UhzBdgBDWmZIQEBYQN1e8nwjwGGAwh/xv3vAIMD7X/2Ll32ffmAdoLqxgphBKR95oJoAy4ZsfY0iH4DA9zqGvwVYh+a+fV5DBwD4gII+Hhnw2/4U/lLcLmkgAerAWZZHfesDHSzaWUb+4gGrjxncP0GBxjH9jB9MiM46F0KTHgwHcY3Fzt+XiwWtNPzwWVkVgJYCF+golRxAiX4cF/lVPn/3foa//RIvwQSABBpqyEUAR4Dcnvc8JsBOwMMf9j9BQE/A+9/dS8z+Nj6gXYl6rMIbgPFfUGDkQPUGpX2MYieA97dKR0eFN8fwPcLejkfU+KxB0l4lsXX9w/6cXH5pfUGmgG0Wmj3HQs8s3RlQ/saBUA9LXAtB0YYOfcpfdckF+grCst31xwzN0I71F4zFqjT9cFfZCcC8ghsoKNUaALv96BfqlT9/8/6Gv8GSRoD1P8UaZ4hBwFPAnp7zPBvAVwCD3/J/f0AaQLzf3ow7/ne+zx2wOnOBsAC1X18g9IDghza+OqHPQUw30wdNBSOH2L4J3q5I63iXAcid3vEWfh9+d9w0qhfBroBfF1N+GQJWbPJZaP6UAPPPehvswZDGP32LH1LJs/nKgpId20ciDZ2OzdfTxZ80/7BS2QYAhYJhqC8VFoCpffVX2dUGQCF+xr/EUn2AE8BFGmKIeUA5ACEe7TwGAHXABJ/sv3mAPEA+H+MMVD7gPzfdWTpVwVkAtl9qoOKBbYdx/zOhucHl98hGPcUGx/n+Cx6GjDd47sH+HIlwfn47vgObxetfAUUAlZhuPpaBz20xWaf+IQBZD/xbiYGExhA9i99wCdO57UJvXa9G3E1yjvUX40WG9MUwiBkOwKnCHSgs1RIAlz31l9fVDIAV/wa/xRJev+qAgxpiSG6AL//hnuy8MAAoP8Tf7H9wQDD//l/sjGr/KH71HUv6TQEigPTfdODzwZIHl8An4XYCMvfEBFpFqkeDfkJeiE8seV6CXptML1z+av4u2wcq+cENQKlXyD+2QSxtRZoavZCAPxA223UBsgXQPUffV4oy+YfCXh2zBrtMzc8qWDSFrDSLsLwY38C2gdEoI9UZALI9+9fTVQ+ADH9Gv8USVIABwMKaXghSACe/4t7n/BBAIz/EX+f/U0Anv/5f8QyDP5z+U11eehbA/UFoX2kgy4Gfh0hA/GEkAYL34MKWxdoHov45HnSQ4HnHgwOafa5ivnx+LVqUKnXBL4BCF6AAdMCt7bkaDL1Kv8bQhFtyAhuFz/1EX1GKGnm6QhvdtsZaTKfPHVhARdl0kDCzmOYAqAHGKBhVHsCLfjUX3RULAAN/hr/BkmuAtsDBGlUIW7/BACUe3bwYv8ZAAx/eP1p/wAA+H8uM7n+nfgUdXzo6ALpBph9KIM8BC4bVwYEha8Cz9x0AzoYMB65+Ml5gUbK6N4ONmdvtrD5L/lUaD+sTQVGAaNgjAX0AOO26Ghu88j9OUMsbPYMTBda9bx8fijY5YYIRHZxGCEwND2bYigXKNJQwrNjmAJtB3Wgz1SNAp74UV8SVRsAmf4a/+RIPQXtBPhoLiGN/o4AnHtM8IH+zgAFf1D9fv6HAPV/NjK3/t74g3Vv6doCqgbIfbeCOgKLGO4ItoV7/0DaLP6EGs0dGvltecxCe+jpD21pV7IN+jf5WGVsrgUGowFvYpIJYv/EtoloRfLZ/BVDGWzuEYsXP/UQfL8obuX2ByB2vRZmLdo95mNNF/DRX8KaY5UCVQexoBVVggJo+HVf5VQhAML+Gv+1SGwHmQbfaB0hzP3eAJ57OvC7/T8B/34//bT91ADxf6gw9P1A+jt2R+pAAysF/n1ngvoA0hVxC52Gi/6x11z7ixuhHYb5Q3k0OwrnOA7JbZOvT/o++S5jdq1LBloDkmH3DZP+7rYmaHPxiPyaQkZsXxWSFz71g3uZKRDlkwfFdXkVYStLPstkWBfi0WTClGNWAiMIxaAbVVQClve2X4lUAACh/hr/okgPCFsIwGgPIW390QCgeyzwUv0/Aft+Mf1S/cQA739FL+r8ivvTduTq9QO2AyB+bYKVAC8UXw4ihxr/StYu+ggbtx38+WF54y8S5eQKGHPQrVz6c/m+Yeys8wW9BQVhlhHh/fK2mWeY8Iz8e0I7bAEYVRdU9il7PCq65GMHenWLFOQpmT5tZVYX5dFjwpVjSwJYCKag81QwAg73oF+VVA=="},"walk_turn_r45":{"n":44,"first":40,"raw":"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"}}/*END384*/,
 // Extremal shoe vertices measured in each ankle's bind frame, not a
 // generic capsule. Check the toe and heel as the foot rolls off the floor.
 toe:{l:[[.0018,-.0221,.0922],[-.0042,-.0181,.0915],[-.0436,.1618,-.0084],[-.0184,.2263,-.0318],[-.0029,.2209,-.0284],[.039,.1462,.0032],[.0106,-.0214,.0905]],
      r:[[-.0028,-.0172,.0924],[-.0105,-.0207,.0907],[-.0454,.1739,-.0152],[.0035,.222,-.0294],[.0139,.223,-.0276],[.0252,.2228,-.0305],[.0361,.161,-.0041],[.0056,-.0179,.0908]]},
 q:new THREE.Quaternion(),b:new THREE.Quaternion(),v:new THREE.Vector3(),pole:new THREE.Vector3(),p:new THREE.Vector3(),axis:new THREE.Vector3(),
 // 385 is loaded after us. Share its distance clock and outgoing pose
 // without re-entering the older gait during a turn. The backing player
 // uses the stricter turn gate (includes every non-interlock veto of 385).
 attach(walk){
  const advance=walk.step,back=Object.create(walk);
  back.gate=(r,K,p)=>this.gate(r,K,p);
  walk.step=function(r,K,p,stamp){
   const s=K.donus384,w=K.omuz385;
   if(s?.play&&w&&YON384.gate(r,K,p)){
    if(w.stamp===stamp)w.weight=ease180(w.blend)*FULLWALK377.mix;
    advance.call(back,r,K,p,stamp);
   }else{
    if(s?.play){s.play='';s.weight=0;s.loop=1;}
    advance.apply(this,arguments);
   }
   YON384.step(r,K,p,stamp);
   if(K.donus384?.play&&K.omuz385)K.omuz385.weight*=K.donus384.loop;
  };
  this.attached=true;
 },
 gate(r,K,p){
  const m=p?.moving||0;
  return p?.cls==='sovalye'&&K?.s&&Z===TOWN&&SET.yon384!==false&&SET.gecis381!==false&&
   (!this.attached||SET.omuz385!==false&&K.omuz385?.blend===1)&&
   !PANEL&&!p.dashS&&!p.tpCast&&!p.tpBack&&!r.kmPickup380&&!K.gecis381?.play&&!K.gecis381?.tail&&
   !(K.idle375?.weight>0)&&!(K.run379?.weight>0)&&m>=1.64&&m<=2.23&&
   FULLWALK377.hero===r&&FULLWALK377.mix>.99&&IDLE375.gate(r,K,p);
 },
 bind(K){
  const tracks=K.gecis381?.tracks;
  if(!tracks||tracks.length!==20)return;
  const legs=['l','r'].map(side=>{
   const L=leg180(K,side),sole=K.sole?.find(o=>o.f===L?.f);
   if(!L||!sole)return;
   return {L,sole,anchor:new THREE.Vector3(),edge:this.toe[side],knee:new THREE.Vector3(),goal:new THREE.Vector3(),shoe:new THREE.Quaternion()};
  });
  if(legs.some(x=>!x))return;
  const carry=[15,17].map(i=>({bone:tracks[i],q:new THREE.Quaternion()}));
  return K.donus384={tracks,legs,carry,stamp:-1,play:'',weight:0,loop:1};
 },
 step(r,K,p,stamp){
  let s=K.donus384;
  if(!this.gate(r,K,p)||!Number.isFinite(stamp)){
   if(s){s.stamp=-1;s.play='';s.weight=0;s.loop=1;}
   return;
  }
  if(!s){s=this.bind(K);if(!s)return;}
  if(s.stamp!==stamp){
   const delta=stamp-s.stamp,u=this.attached?(K.omuz385.phase+.45)%1:klip125.u;
   if(s.stamp<0||delta>85||delta<0){
    s.play='';s.weight=0;s.loop=1;s.base=p.face;s.at=stamp;
   }
   const a=angDiff(p.face,s.base),d=Math.abs(a);
   if(!s.play&&d>=.54&&d<=1.02){
    const left=a>0;
    s.play=left?'walk_turn_l45':'walk_turn_r45';
    s.period=left?24:22;s.start=stamp-delta;
    // Find a matching lead foot in the corresponding source. The incoming
    // gait clock continues untouched behind the absolute transition.
    const heel=left?64:52,center=left?67:54;
    const x=heel+(u-.45)*s.period;
    s.key=x+Math.round((center-x)/s.period)*s.period;
    s.goal=p.face;s.last=u;s.first=stamp;s.release=0;
   }
   if(s.play||d>1.02||stamp-s.at>=115){s.base=p.face;s.at=stamp;}
   s.stamp=stamp;
   if(s.play){
    const t=(stamp-s.start)*.001,c=this.clips[s.play];
    s.key+=((u-s.last+1)%1)*s.period;s.last=u;
    s.phase=clamp(s.key-c.first,0,c.n-1)/c.n;
    // A second heading change is input, not a new queued action.
    // Relinquish the old pose over a short visual tail instead of
    // snapping the free elbow to the walking loop in one frame.
    if(!s.release&&Math.abs(angDiff(p.face,s.goal))>.46){
     s.release=stamp;s.gain=s.weight;
    }
    const tail=s.release?ease180(1-(stamp-s.release)/192):1;
    if(t>=.526||!tail){
     s.weight=0;s.play='';s.loop=1;
    }else{
     s.into=t<.20;
     s.weight=ease180(t/.183)*ease180((.526-t)/.197);
     if(s.release)s.weight=Math.min(s.weight,s.gain*tail);
     s.loop=1-s.weight;
    }
   }
  }
  if(s.play&&s.weight>0)this.pose(r,K,s);
  else for(const leg of s.legs)leg.anchor.setFromMatrixPosition(leg.L.f.matrixWorld);
 },
 pose(r,K,s){
  this.clip=this.clips[s.play];this.keys=GECIS381.decode(this.clip);
  if(!this.keys)return;
  for(const leg of s.legs){
   const L=leg.L;
   leg.goal.setFromMatrixPosition(L.f.matrixWorld);
   if(s.stamp===s.first){
    const pg=K.omuz385?.phase??0, idx=leg===s.legs[0]?0:1;
    const pins=this.attached&&OMUZ385.clip.pins;
    leg.at=pg;leg.lift=(idx===0?.477:.966)-pg;
    leg.plant=!!pins&&pins[Math.round(pg*pins.length)%pins.length][idx]===1&&leg.anchor.distanceTo(leg.goal)<.16;
   }
   const hip=this.v.setFromMatrixPosition(L.u.matrixWorld);
   this.axis.subVectors(leg.goal,hip).normalize();
   leg.knee.setFromMatrixPosition(L.l.matrixWorld).sub(hip);
   leg.knee.addScaledVector(this.axis,-this.axis.dot(leg.knee)).normalize();
   readQuat180(L.f,leg.shoe,L.direct);
  }
  for(const c of s.carry)readQuat180(c.bone,c.q,true);
  // Reuse 379's 20-track absolute player. There is no additive turn motion.
  const floorY=K.s.position.y;
  RUN379.draw.call(this,r,K,s);
  if(this.attached){
   // Both feet remain on the Omuzlu support schedule. Bound the vertical
   // displacement against that same ground plane before solving reach.
   K.s.position.y=floorY+.004*Math.tanh((K.s.position.y-floorY)/.017);
   K.s.updateMatrixWorld(true);
  }
  // The native shield has a fixed frame. Retain the capture's elbow path,
  // limiting only the angles of the two small joints within this socket.
  for(const c of s.carry){
   const actual=readQuat180(c.bone,this.q,true);
   const bound=s.weight*.058;
   c.q.slerp(actual,Math.min(1,bound/Math.max(1e-6,c.q.angleTo(actual))));
   c.bone.quaternion.copy(readQuat180(c.bone.parent,this.b,true).invert().multiply(c.q));
   c.bone.updateWorldMatrix(false,true);
  }
  for(const leg of s.legs){
   const L=leg.L,o=leg.sole,goal=leg.goal,shoe=leg.shoe;
   const y=r.root.matrixWorld.elements[13],scale=this.v.setFromMatrixColumn(L.f.matrixWorld,1).length();
   const above=goal.y+this.v.copy(o.fl).multiplyScalar(scale).applyQuaternion(shoe).y-y;
   const swing=ease180((above-.085)/.125);
   goal.lerp(this.v.setFromMatrixPosition(L.f.matrixWorld),(this.attached?.06:.18)*swing);
   shoe.slerp(readQuat180(L.f,this.q,L.direct),(this.attached?.17:.55)*swing);
   let edge=this.v.copy(o.fl).applyQuaternion(shoe).y;
   for(const vertex of leg.edge)edge=Math.min(edge,this.v.fromArray(vertex).applyQuaternion(shoe).y);
   if(leg.plant){
    // Keep the previously loaded foot with its world contact through
    // the yaw change, then release as the captured boot lifts.
    const advance=(K.omuz385.phase+1-leg.at)%1;
    const hold=ease180((leg.lift+.086-advance)/.139)*ease180((.49-(s.stamp-s.first)*.001)/.15);
    this.v.subVectors(leg.anchor,goal);this.v.y=0;
    this.v.clampLength(0,.076);
    goal.addScaledVector(this.v,.67*hold);
   }
   const floor=y+(this.attached?.003:.009)-edge*scale;
   if(floor>goal.y)goal.y+=Math.min(.09,floor-goal.y)*ease180(1.9*s.weight);
   // The source and game may have different leading feet on a quick
   // change. Bias the pole forward across the planted-foot swap rather
   // than following the ill-conditioned projection of a straight knee.
   const yaw=r.yaw.rotation.y;
   const rel=angDiff(Math.atan2(leg.knee.x,leg.knee.z),yaw);
   if(s.stamp===s.first)leg.lead=clamp(rel,-1.42,1.42);
   const angle=yaw+(this.attached?rel*(1-.24*s.weight):(s.into?leg.lead:rel)*(1-s.weight));
   this.pole.set(Math.sin(angle),0,Math.cos(angle));
   solveLeg180(L,goal,1,.42,this.pole,shoe);
  }
 }
};
if(typeof GECIS381!=='undefined'&&typeof RUN379!=='undefined'&&typeof FULLWALK377!=='undefined'&&typeof IDLE375!=='undefined'){
 const before384=applyStance180;
 applyStance180=function(r,K,p=P,stamp=last){
  const out=before384.apply(this,arguments);
  if(!YON384.attached&&typeof OMUZ385!=='undefined')YON384.attach(OMUZ385);
  if(!YON384.attached&&r&&K?.s&&p?.cls==='sovalye'&&r===p.rig)YON384.step(r,K,p,stamp);
  return out;
 };
}
