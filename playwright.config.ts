import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,

  //Tag 
  //grep: /@sanity/,  // tags based execution
  //grep: /(?=.*@sanity)(?=.*@regression)/, // run both sanity and regression tests
  //grepInvert:/@regression/,  // skip testcases execution for this tagname
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  //retries: process.env.CI ? 2 : 0,  // retry test in pipeline for failure

  // Retry on globaly for all testcases
  //retries:3,  //locally
  /* Opt out of parallel tests on CI. */
  //workers: process.env.CI ? 1 : undefined,
  workers:1,  // if worker is 1 then test executed in serial mode if more than 1 then executed in parallel if option is enabled

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  // reporter:[['html',{open:'never', outputFolder:'html-report'}],
  //           ['list'],
  //           ['line'],
  //           ['dot'],
  //           ['junit',{outputFile:'result.xml'}],
  //           ['json',{outputFile:'result.json'}],
  //           ['allure-playwright']
  //           ], //always, never, on-failure
  //timeout:10000,  // applicable for all tests (default is 30sec)
  //expect:{timeout:30000}, // applicable for all expect(assertion) (default is 5sec)
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    //viewport: {height:1600, width:1750},
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
     trace: 'retry-with-trace',  // only testcase failed
    //screenshot:'only-on-failure', //off, on , on-first-failure, only-on-failure
    //video:'retain-on-failure' //whenever test failed then add vedio
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      //fullyParallel:true,  // run parallel if browser is chrome
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
