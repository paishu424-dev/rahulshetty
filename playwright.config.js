// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 30 *1000,      // this timeout is aplicable for every step 
  expect : {
    timeout: 5000 ,
  },
   reporter : 'html',
  /* Run tests in files in parallel */
  use: {
    browserName: 'chromium',
    headless : false
    
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    
  },

});

module.exports =  config

