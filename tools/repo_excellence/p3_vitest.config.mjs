import {defineConfig} from 'vitest/config';
export default defineConfig({
 test:{include:['tools/repo_excellence/p3_vitest.test.mjs'],environment:'node',fileParallelism:false,maxWorkers:1,reporters:['default']},
});
