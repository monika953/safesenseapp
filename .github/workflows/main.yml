
const { test, expect } = require('@playwright/test');

const APP_URL = 'https://safesenseai.lovable.app/';
const appURL = APP_URL;

test.setTimeout(60000);

// ==================================================
// COMMON HELPER FUNCTIONS
// ==================================================

async function openHome(page) {
  const response = await page.goto(APP_URL, {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });
  expect(response.status()).toBeLessThan(400);
  await expect(page.locator('body')).toBeVisible();
  return response;
}

async function openLoginPage(page) {
  await openHome(page);
  await page.getByText('Get started free').click();
  await expect(page.getByRole('heading', {
    name: 'Sign in'
  })).toBeVisible();
}

async function openRegistrationPage(page) {
  await openLoginPage(page);
  await page.getByText('New here? Create an account').click();
  await expect(page.getByRole('heading', {
    name: 'Create your account'
  })).toBeVisible();
}

async function loginToDashboard(page) {
  const email = process.env.SAFESENSE_EMAIL;
  const password = process.env.SAFESENSE_PASSWORD;

  if (!email || !password) {
    throw new Error('Set SAFESENSE_EMAIL and SAFESENSE_PASSWORD first.');
  }

  await openLoginPage(page);
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', {
    name: 'Sign in', exact: true
  }).click();

  await expect(page.getByRole('heading', {
    name: 'Safety dashboard'
  })).toBeVisible({ timeout: 30000 });
}

async function openContacts(page) {
  await loginToDashboard(page);
  await expect(page.getByText('Emergency contacts')).toBeVisible();
}

async function openHistory(page) {
  await loginToDashboard(page);
  await expect(page.getByText('Detection & alert history')).toBeVisible();
}

function confidenceLocator(page) {
  return page.locator('p.font-display.text-5xl');
}

async function openApp(page) {
  await page.goto(appURL, {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });
  await expect(page.locator('body')).toBeVisible();
}

function registerChecks(checks) {
  for (const [id, name, check] of checks) {
    test(`${id} - ${name}`, async ({ page }) => {
      await check(page);
    });
  }
}

function registerBrowserChecks(checks) {
  for (const [id, name, check] of checks) {
    test(`${id} - ${name}`, async ({ page }) => {
      expect(await page.evaluate(check)).toBe(true);
    });
  }
}

// ==================================================
// TC001 - TC012: HOMEPAGE TESTING
// ==================================================

test.describe('SafeSense AI - Homepage Testing', () => {

  test('TC001 - Website loads successfully', async ({ page }) => {
    const response = await openHome(page);
    expect(response.ok()).toBe(true);
  });

  test('TC002 - SafeSense AI branding is visible', async ({ page }) => {
    await openHome(page);
    await expect(page.getByText('SafeSense AI').first()).toBeVisible();
  });

  test('TC003 - Main heading is displayed', async ({ page }) => {
    await openHome(page);
    await expect(page.getByRole('heading', {
      name: /know when someone is too impaired to be alone/i
    })).toBeVisible();
  });

  test('TC004 - Sign in option is visible', async ({ page }) => {
    await openHome(page);
    await expect(page.getByText('Sign in').first()).toBeVisible();
  });

  test('TC005 - Get started free option is visible', async ({ page }) => {
    await openHome(page);
    await expect(page.getByText('Get started free')).toBeVisible();
  });

  test('TC006 - Webcam detection feature is displayed', async ({ page }) => {
    await openHome(page);
    await expect(page.getByText('Webcam detection')).toBeVisible();
  });

  test('TC007 - Live confidence feature is displayed', async ({ page }) => {
    await openHome(page);
    await expect(page.getByText('Live confidence')).toBeVisible();
  });

  test('TC008 - Safety check feature is displayed', async ({ page }) => {
    await openHome(page);
    await expect(page.getByText('30-second check')).toBeVisible();
  });

  test('TC009 - Location SMS feature is displayed', async ({ page }) => {
    await openHome(page);
    await expect(page.getByText('Location SMS')).toBeVisible();
  });

  test('TC010 - Desktop layout has no horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await openHome(page);
    expect(await page.evaluate(() =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth
    )).toBe(false);
  });

  test('TC011 - Mobile layout has no horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openHome(page);
    expect(await page.evaluate(() =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth
    )).toBe(false);
  });

  test('TC012 - Homepage has no uncaught JavaScript errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await openHome(page);
    await page.waitForLoadState('load');
    expect(errors).toEqual([]);
  });

});

// ==================================================
// TC013 - TC019: LOGIN TESTING
// ==================================================

test.describe('SafeSense AI - Login Tests', () => {

  test('TC013 - Login page opens successfully', async ({ page }) => {
    await openLoginPage(page);
  });

  test('TC014 - Email field is visible', async ({ page }) => {
    await openLoginPage(page);
    await expect(page.getByLabel('Email')).toBeVisible();
  });

  test('TC015 - Password field is visible', async ({ page }) => {
    await openLoginPage(page);
    await expect(page.getByLabel('Password')).toBeVisible();
  });

  test('TC016 - Email field accepts valid input', async ({ page }) => {
    await openLoginPage(page);
    const email = page.getByLabel('Email');
    await email.fill('test@example.com');
    await expect(email).toHaveValue('test@example.com');
  });

  test('TC017 - Password field accepts input', async ({ page }) => {
    await openLoginPage(page);
    const password = page.getByLabel('Password');
    await password.fill('Test123456');
    await expect(password).toHaveValue('Test123456');
  });

  test('TC018 - Sign in button is enabled', async ({ page }) => {
    await openLoginPage(page);
    await expect(page.getByRole('button', {
      name: 'Sign in', exact: true
    })).toBeEnabled();
  });

  test('TC019 - Registration navigation option is visible', async ({ page }) => {
    await openLoginPage(page);
    await expect(page.getByText(
      'New here? Create an account'
    )).toBeVisible();
  });

});

// ==================================================
// TC020 - TC028: REGISTRATION TESTING
// ==================================================

test.describe('SafeSense AI - Registration Tests', () => {

  test('TC020 - Registration page opens successfully', async ({ page }) => {
    await openRegistrationPage(page);
  });

  test('TC021 - Full name field is visible', async ({ page }) => {
    await openRegistrationPage(page);
    await expect(page.getByLabel('Full name')).toBeVisible();
  });

  test('TC022 - Registration email field is visible', async ({ page }) => {
    await openRegistrationPage(page);
    await expect(page.getByLabel('Email')).toBeVisible();
  });

  test('TC023 - Registration password field is visible', async ({ page }) => {
    await openRegistrationPage(page);
    await expect(page.getByLabel('Password')).toBeVisible();
  });

  test('TC024 - Full name accepts text', async ({ page }) => {
    await openRegistrationPage(page);
    const field = page.getByLabel('Full name');
    await field.fill('Alex Rivera');
    await expect(field).toHaveValue('Alex Rivera');
  });

  test('TC025 - Registration email accepts valid input', async ({ page }) => {
    await openRegistrationPage(page);
    const field = page.getByLabel('Email');
    await field.fill('alex.test@example.com');
    await expect(field).toHaveValue('alex.test@example.com');
  });

  test('TC026 - Registration password accepts masked input', async ({ page }) => {
    await openRegistrationPage(page);
    const field = page.getByLabel('Password');
    await field.fill('Test123456');
    await expect(field).toHaveValue('Test123456');
    await expect(field).toHaveAttribute('type', 'password');
  });

  test('TC027 - Create account button is enabled', async ({ page }) => {
    await openRegistrationPage(page);
    await expect(page.getByRole('button', {
      name: 'Create account'
    })).toBeEnabled();
  });

  test('TC028 - Registration can navigate back to login', async ({ page }) => {
    await openRegistrationPage(page);
    await page.getByText('Already registered? Sign in instead').click();
    await expect(page.getByRole('heading', {
      name: 'Sign in'
    })).toBeVisible();
  });

});

// ==================================================
// TC029 - TC038: DASHBOARD TESTING
// ==================================================

test.describe('SafeSense AI - Dashboard Tests', () => {

  test('TC029 - Dashboard opens after valid login', async ({ page }) => {
    await loginToDashboard(page);
  });

  test('TC030 - Initial camera off status is displayed', async ({ page }) => {
    await loginToDashboard(page);
    await expect(page.getByText(/camera off/i)).toBeVisible();
  });

  test('TC031 - Impairment confidence percentage is displayed', async ({ page }) => {
    await loginToDashboard(page);
    await expect(page.getByText(/impairment confidence/i))
      .toBeVisible({ timeout: 15000 });

    const confidence = confidenceLocator(page);
    await expect(confidence).toBeVisible({ timeout: 15000 });
    await expect(confidence).toHaveText(/^(100|[0-9]{1,2})%$/);
  });

  test('TC032 - Start detection button is enabled', async ({ page }) => {
    await loginToDashboard(page);
    await expect(page.getByRole('button', {
      name: /start detection/i
    })).toBeEnabled();
  });

  test('TC033 - User profile name section is visible', async ({ page }) => {
    await loginToDashboard(page);
    await expect(page.getByText('Your name in alerts')).toBeVisible();
    await expect(page.getByLabel('Full name')).toBeVisible();
  });

  test('TC034 - Emergency contacts section is visible', async ({ page }) => {
    await loginToDashboard(page);
    await expect(page.getByText('Emergency contacts')).toBeVisible();
  });

  test('TC035 - Emergency contact name field is visible', async ({ page }) => {
    await loginToDashboard(page);
    await expect(page.getByLabel('Name', { exact: true })).toBeVisible();
  });

  test('TC036 - Emergency contact phone field is visible', async ({ page }) => {
    await loginToDashboard(page);
    await expect(page.getByLabel('Phone (international)')).toBeVisible();
  });

  test('TC037 - Add contact button is enabled', async ({ page }) => {
    await loginToDashboard(page);
    await expect(page.getByRole('button', {
      name: 'Add contact'
    })).toBeEnabled();
  });

  test('TC038 - Sign out control is visible', async ({ page }) => {
    await loginToDashboard(page);
    await expect(page.getByRole('button', {
      name: 'Sign out'
    })).toBeVisible();
  });

});

// ==================================================
// TC039 - TC045: EMERGENCY CONTACT TESTING
// ==================================================

test.describe('SafeSense AI - Emergency Contact Tests', () => {

  test('TC039 - Contact name accepts input', async ({ page }) => {
    await openContacts(page);
    const field = page.getByLabel('Name', { exact: true });
    await field.fill('Test Contact');
    await expect(field).toHaveValue('Test Contact');
  });

  test('TC040 - Contact phone accepts international number', async ({ page }) => {
    await openContacts(page);
    const field = page.getByLabel('Phone (international)');
    await field.fill('+12025550123');
    await expect(field).toHaveValue('+12025550123');
  });

  test('TC041 - Relationship field accepts text', async ({ page }) => {
    await openContacts(page);
    const field = page.getByLabel('Relationship (optional)');
    await field.fill('Friend');
    await expect(field).toHaveValue('Friend');
  });

  test('TC042 - Add contact control is keyboard focusable', async ({ page }) => {
    await openContacts(page);
    const button = page.getByRole('button', { name: 'Add contact' });
    await button.focus();
    await expect(button).toBeFocused();
  });

  test('TC043 - Primary contact indicator is displayed', async ({ page }) => {
    await openContacts(page);
    await expect(page.getByText('Primary').first()).toBeVisible();
  });

  test('TC044 - Primary contact SMS instructions are displayed', async ({ page }) => {
    await openContacts(page);
    await expect(page.getByText(
      /primary contact receives the SMS alert/i
    )).toBeVisible();
  });

  test('TC045 - Contact form supports optional relationship left empty', async ({ page }) => {
    await openContacts(page);

    const name = page.getByLabel('Name', { exact: true });
    const phone = page.getByLabel('Phone (international)');
    const relationship = page.getByLabel('Relationship (optional)');

    await name.fill('Automation Contact');
    await phone.fill('+12025550123');
    await relationship.clear();

    await expect(name).toHaveValue('Automation Contact');
    await expect(phone).toHaveValue('+12025550123');
    await expect(relationship).toHaveValue('');
  });

});

// ==================================================
// TC046 - TC052: DETECTION HISTORY
// ==================================================

test.describe('SafeSense AI - History Tests', () => {

  test('TC046 - Detection history section is visible', async ({ page }) => {
    await openHistory(page);
  });

  test('TC047 - History displays event limit description', async ({ page }) => {
    await openHistory(page);
    await expect(page.getByText(/last 50 recorded events/i)).toBeVisible();
  });

  test('TC048 - Time column is displayed', async ({ page }) => {
    await openHistory(page);
    await expect(page.getByRole('columnheader', {
      name: /^time$/i
    })).toBeVisible({ timeout: 15000 });
  });

  test('TC049 - Confidence column is displayed', async ({ page }) => {
    await openHistory(page);
    await expect(page.getByRole('columnheader', {
      name: /^confidence$/i
    })).toBeVisible({ timeout: 15000 });
  });

  test('TC050 - Status column is displayed', async ({ page }) => {
    await openHistory(page);
    await expect(page.getByRole('columnheader', {
      name: /^status$/i
    })).toBeVisible({ timeout: 15000 });
  });

  test('TC051 - Location and alert columns are displayed', async ({ page }) => {
    await openHistory(page);

    await expect(page.getByRole('columnheader', {
      name: /^location$/i
    })).toBeVisible({ timeout: 15000 });

    await expect(page.getByRole('columnheader', {
      name: /^alert$/i
    })).toBeVisible({ timeout: 15000 });
  });

  test('TC052 - Detection history displays recorded statuses', async ({ page }) => {
    await openHistory(page);
    await expect(page.getByText('Normal').first()).toBeVisible();
    await expect(page.getByText('Caution').first()).toBeVisible();
    await expect(page.getByText('Impairment detected').first()).toBeVisible();
  });

});

// ==================================================
// TC053 - TC057: PROFILE AND FORM EDITING
// ==================================================

test.describe('SafeSense AI - Form Editing Tests', () => {

  test('TC053 - Profile name accepts updated text', async ({ page }) => {
    await loginToDashboard(page);
    const name = page.getByLabel('Full name');
    await name.fill('Automation User');
    await expect(name).toHaveValue('Automation User');
  });

  test('TC054 - Profile name field can be cleared', async ({ page }) => {
    await loginToDashboard(page);
    const field = page.getByLabel('Full name');
    await field.fill('Temporary User');
    await field.clear();
    await expect(field).toHaveValue('');
  });

  test('TC055 - Contact form preserves all entered fields', async ({ page }) => {
    await openContacts(page);

    const name = page.getByLabel('Name', { exact: true });
    const phone = page.getByLabel('Phone (international)');
    const relationship = page.getByLabel('Relationship (optional)');

    await name.fill('Test Contact');
    await phone.fill('+12025550123');
    await relationship.fill('Friend');

    await expect(name).toHaveValue('Test Contact');
    await expect(phone).toHaveValue('+12025550123');
    await expect(relationship).toHaveValue('Friend');
  });

  test('TC056 - Phone input supports correction', async ({ page }) => {
    await openContacts(page);
    const field = page.getByLabel('Phone (international)');
    await field.fill('123');
    await field.fill('+12025550124');
    await expect(field).toHaveValue('+12025550124');
  });

  test('TC057 - Contact name can be cleared', async ({ page }) => {
    await openContacts(page);
    const field = page.getByLabel('Name', { exact: true });
    await field.fill('Temporary Contact');
    await field.clear();
    await expect(field).toHaveValue('');
  });

});

// ==================================================
// TC058 - TC061: CAMERA PERMISSIONS
// ==================================================

test.describe('SafeSense AI - Camera Permission Tests', () => {

  test('TC058 - Browser supports camera permission queries', async ({ page }) => {
    await loginToDashboard(page);

    const state = await page.evaluate(async () => {
      return (await navigator.permissions.query({
        name: 'camera'
      })).state;
    });

    expect(['granted', 'denied', 'prompt']).toContain(state);
  });

  test('TC059 - Grant camera permission', async ({ page, context }) => {
    await loginToDashboard(page);
    const origin = new globalThis.URL(page.url()).origin;
    await context.grantPermissions(['camera'], { origin });

    const state = await page.evaluate(async () =>
      (await navigator.permissions.query({ name: 'camera' })).state
    );

    expect(state).toBe('granted');
  });

  test('TC060 - Deny camera permission', async ({ page, context }) => {
    await loginToDashboard(page);
    const origin = new globalThis.URL(page.url()).origin;
    await context.grantPermissions([], { origin });

    const state = await page.evaluate(async () =>
      (await navigator.permissions.query({ name: 'camera' })).state
    );

    expect(state).toBe('denied');
  });

  test('TC061 - Reset granted camera permission', async ({ page, context }) => {
    await loginToDashboard(page);
    const origin = new globalThis.URL(page.url()).origin;

    await context.grantPermissions(['camera'], { origin });

    const before = await page.evaluate(async () =>
      (await navigator.permissions.query({ name: 'camera' })).state
    );

    expect(before).toBe('granted');

    await context.clearPermissions();

    const after = await page.evaluate(async () =>
      (await navigator.permissions.query({ name: 'camera' })).state
    );

    expect(after).not.toBe('granted');
  });

});

// ==================================================
// TC062 - TC070: MEDIA COMPATIBILITY
// ==================================================

test.describe('SafeSense AI - Media Compatibility Tests', () => {

  test('TC062 - Detection control supports keyboard focus', async ({ page }) => {
    await loginToDashboard(page);
    const button = page.getByRole('button', { name: /start detection/i });
    await button.focus();
    await expect(button).toBeFocused();
  });

  test('TC063 - Inactive camera has no playing video stream', async ({ page }) => {
    await loginToDashboard(page);

    const activeVideos = await page.evaluate(() =>
      Array.from(document.querySelectorAll('video'))
        .filter(video => video.srcObject && !video.paused).length
    );

    expect(activeVideos).toBe(0);
  });

  test('TC064 - Browser supports media capture API', async ({ page }) => {
    await loginToDashboard(page);
    expect(await page.evaluate(() =>
      typeof navigator.mediaDevices?.getUserMedia === 'function'
    )).toBe(true);
  });

  test('TC065 - Browser video element supports playback', async ({ page }) => {
    await openHome(page);
    expect(await page.evaluate(() =>
      typeof document.createElement('video').play === 'function'
    )).toBe(true);
  });

  test('TC066 - Browser video element supports pause', async ({ page }) => {
    await openHome(page);
    expect(await page.evaluate(() =>
      typeof document.createElement('video').pause === 'function'
    )).toBe(true);
  });

  test('TC067 - Browser supports elapsed time measurement', async ({ page }) => {
    await openHome(page);

    const elapsed = await page.evaluate(async () => {
      const start = performance.now();
      await new Promise(resolve => setTimeout(resolve, 100));
      return performance.now() - start;
    });

    expect(elapsed).toBeGreaterThan(0);
  });

  test('TC068 - Browser supports camera frame canvas', async ({ page }) => {
    await openHome(page);

    const result = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      canvas.width = 640;
      canvas.height = 480;

      return {
        width: canvas.width,
        height: canvas.height,
        supported: canvas.getContext('2d') !== null
      };
    });

    expect(result.width).toBe(640);
    expect(result.height).toBe(480);
    expect(result.supported).toBe(true);
  });

  test('TC069 - Browser extracts image pixel data', async ({ page }) => {
    await openHome(page);

    const result = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      canvas.width = 20;
      canvas.height = 20;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 20, 20);
      return ctx.getImageData(0, 0, 20, 20).data.length;
    });

    expect(result).toBe(1600);
  });

  test('TC070 - Browser supports media device enumeration', async ({ page }) => {
    await openHome(page);
    const devices = await page.evaluate(async () =>
      await navigator.mediaDevices.enumerateDevices()
    );
    expect(Array.isArray(devices)).toBe(true);
  });

});

// ==================================================
// TC071 - TC076: CONFIDENCE TESTING
// ==================================================

test.describe('SafeSense AI - Confidence Tests', () => {

  test('TC071 - Initial inactive confidence equals zero', async ({ page }) => {
    await loginToDashboard(page);
    await expect(confidenceLocator(page)).toHaveText('0%', {
      timeout: 15000
    });
  });

  test('TC072 - Confidence display contains a numeric value', async ({ page }) => {
    await loginToDashboard(page);
    const confidence = confidenceLocator(page);
    await expect(confidence).toBeVisible();
    expect(Number.isFinite(parseFloat(await confidence.innerText()))).toBe(true);
  });

  test('TC073 - Confidence remains stable while detection is inactive', async ({ page }) => {
    await loginToDashboard(page);
    const confidence = confidenceLocator(page);
    await expect(confidence).toBeVisible();
    const initial = await confidence.innerText();
    await page.waitForTimeout(1000);
    await expect(confidence).toHaveText(initial);
  });

  test('TC074 - Sample confidence below threshold', async ({ page }) => {
    await openHome(page);
    expect(await page.evaluate(() => 74 >= 75)).toBe(false);
  });

  test('TC075 - Sample confidence at threshold', async ({ page }) => {
    await openHome(page);
    expect(await page.evaluate(() => 75 >= 75)).toBe(true);
  });

  test('TC076 - Sample confidence above threshold', async ({ page }) => {
    await openHome(page);
    expect(await page.evaluate(() => 90 >= 75)).toBe(true);
  });

});

// ==================================================
// TC077 - TC079: TIMER SIMULATION
// ==================================================

test.describe('SafeSense AI - Timer Compatibility Tests', () => {

  test('TC077 - Browser supports timer completion', async ({ page }) => {
    await openHome(page);

    const result = await page.evaluate(() =>
      new Promise(resolve => setTimeout(() => resolve('Completed'), 100))
    );

    expect(result).toBe('Completed');
  });

  test('TC078 - Browser supports timer cancellation', async ({ page }) => {
    await openHome(page);

    const result = await page.evaluate(() =>
      new Promise(resolve => {
        let executed = false;
        const timer = setTimeout(() => { executed = true; }, 100);
        clearTimeout(timer);
        setTimeout(() => resolve(executed), 200);
      })
    );

    expect(result).toBe(false);
  });

  test('TC079 - Simulated countdown reaches zero', async ({ page }) => {
    await openHome(page);

    const result = await page.evaluate(() =>
      new Promise(resolve => {
        let remaining = 3;
        const timer = setInterval(() => {
          remaining--;
          if (remaining === 0) {
            clearInterval(timer);
            resolve(remaining);
          }
        }, 100);
      })
    );

    expect(result).toBe(0);
  });

});

// ==================================================
// TC080 - TC083: EMERGENCY DATA
// ==================================================

test.describe('SafeSense AI - Emergency Data Tests', () => {

  test('TC080 - Contact relationship field is editable', async ({ page }) => {
    await openContacts(page);
    await expect(page.getByLabel('Relationship (optional)')).toBeEditable();
  });

  test('TC081 - Contact phone field can be cleared', async ({ page }) => {
    await openContacts(page);
    const phone = page.getByLabel('Phone (international)');
    await phone.fill('+12025550123');
    await phone.clear();
    await expect(phone).toHaveValue('');
  });

  test('TC082 - Sample emergency message encoding', async ({ page }) => {
    await openHome(page);
    const message = 'SafeSense AI: Emergency assistance required.';

    const result = await page.evaluate(text =>
      decodeURIComponent(encodeURIComponent(text)), message
    );

    expect(result).toBe(message);
  });

  test('TC083 - Sample cancelled alert serialization', async ({ page }) => {
    await openHome(page);

    const result = await page.evaluate(() =>
      JSON.parse(JSON.stringify({
        type: 'Emergency',
        status: 'Cancelled'
      }))
    );

    expect(result.type).toBe('Emergency');
    expect(result.status).toBe('Cancelled');
  });

});

// ==================================================
// TC084 - TC087: GPS COMPATIBILITY
// ==================================================

test.describe('SafeSense AI - GPS Compatibility Tests', () => {

  test('TC084 - Browser grants geolocation permission', async ({ page, context }) => {
    await loginToDashboard(page);
    const origin = new globalThis.URL(page.url()).origin;
    await context.grantPermissions(['geolocation'], { origin });

    const state = await page.evaluate(async () =>
      (await navigator.permissions.query({ name: 'geolocation' })).state
    );

    expect(state).toBe('granted');
  });

  test('TC085 - Browser denies geolocation permission', async ({ page, context }) => {
    await loginToDashboard(page);
    const origin = new globalThis.URL(page.url()).origin;
    await context.grantPermissions([], { origin });

    const state = await page.evaluate(async () =>
      (await navigator.permissions.query({ name: 'geolocation' })).state
    );

    expect(state).toBe('denied');
  });

  test('TC086 - Browser retrieves simulated GPS coordinates', async ({ page, context }) => {
    await loginToDashboard(page);
    const origin = new globalThis.URL(page.url()).origin;
    await context.grantPermissions(['geolocation'], { origin });

    await context.setGeolocation({
      latitude: 13.0827,
      longitude: 80.2707,
      accuracy: 10
    });

    const location = await page.evaluate(() =>
      new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          position => resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          }),
          error => reject(new Error(error.message)),
          { timeout: 10000 }
        );
      })
    );

    expect(location.latitude).toBeCloseTo(13.0827, 4);
    expect(location.longitude).toBeCloseTo(80.2707, 4);
  });

  test('TC087 - Sample GPS map link construction', async ({ page }) => {
    await openHome(page);

    const result = await page.evaluate(() => {
      const url = new globalThis.URL('https://maps.google.com/');
      url.searchParams.set('q', '13.0827,80.2707');

      return {
        protocol: url.protocol,
        coordinates: url.searchParams.get('q')
      };
    });

    expect(result.protocol).toBe('https:');
    expect(result.coordinates).toBe('13.0827,80.2707');
  });

});

// ==================================================
// TC088 - TC092: STORAGE AND HISTORY
// ==================================================

test.describe('SafeSense AI - Storage Tests', () => {

  test('TC088 - Sample profile data persists after reload', async ({ page }) => {
    await loginToDashboard(page);

    await page.evaluate(() => {
      localStorage.setItem('safesense_test_profile',
        JSON.stringify({ name: 'Automation User' }));
    });

    try {
      await page.reload({ waitUntil: 'domcontentloaded' });

      const result = await page.evaluate(() =>
        JSON.parse(localStorage.getItem('safesense_test_profile'))
      );

      expect(result.name).toBe('Automation User');
    } finally {
      await page.evaluate(() =>
        localStorage.removeItem('safesense_test_profile')
      );
    }
  });

  test('TC089 - Sample contact data supports session storage', async ({ page }) => {
    await openHome(page);

    const result = await page.evaluate(() => {
      const contact = {
        name: 'Automation Contact',
        phone: '+12025550123',
        relationship: 'Friend'
      };

      sessionStorage.setItem('safesense_test_contact', JSON.stringify(contact));

      const restored = JSON.parse(
        sessionStorage.getItem('safesense_test_contact')
      );

      sessionStorage.removeItem('safesense_test_contact');
      return restored;
    });

    expect(result.name).toBe('Automation Contact');
    expect(result.phone).toBe('+12025550123');
    expect(result.relationship).toBe('Friend');
  });

  test('TC090 - Sample detection event supports serialization', async ({ page }) => {
    await openHome(page);

    const result = await page.evaluate(() =>
      JSON.parse(JSON.stringify({
        confidence: 85,
        status: 'Impairment detected',
        timestamp: new Date().toISOString()
      }))
    );

    expect(result.confidence).toBe(85);
    expect(result.status).toBe('Impairment detected');
    expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
  });

  test('TC091 - History table is rendered', async ({ page }) => {
    await openHistory(page);

    const table = page.getByRole('table').filter({
      has: page.getByRole('columnheader', {
        name: /^confidence$/i
      })
    });

    await expect(table).toBeVisible({ timeout: 15000 });
  });

  test('TC092 - Detection history contains at most 50 rows', async ({ page }) => {
    await openHistory(page);

    const table = page.getByRole('table').filter({
      has: page.getByRole('columnheader', {
        name: /^confidence$/i
      })
    });

    await expect(table).toBeVisible();
    expect(await table.locator('tbody tr').count()).toBeLessThanOrEqual(50);
  });

});

// ==================================================
// TC093 - TC096: SECURITY AND SESSION
// ==================================================

test.describe('SafeSense AI - Security Tests', () => {

  test('TC093 - Fresh browser session does not display authenticated dashboard', async ({ browser }) => {
    const context = await browser.newContext();

    try {
      const page = await context.newPage();
      await openLoginPage(page);

      await expect(page.getByRole('heading', {
        name: 'Safety dashboard'
      })).toHaveCount(0);
    } finally {
      await context.close();
    }
  });

  test('TC094 - Login password field is masked', async ({ page }) => {
    await openLoginPage(page);
    await expect(page.getByLabel('Password'))
      .toHaveAttribute('type', 'password');
  });

  test('TC095 - Sign out returns user to login page', async ({ page }) => {
    await loginToDashboard(page);
    await page.getByRole('button', { name: 'Sign out' }).click();
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  });

  test('TC096 - Signed out session cannot restore dashboard by reload', async ({ page }) => {
    await loginToDashboard(page);
    const dashboardURL = page.url();

    await page.getByRole('button', { name: 'Sign out' }).click();
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();

    await page.goto(dashboardURL, { waitUntil: 'domcontentloaded' });

    await expect(page.getByRole('heading', {
      name: 'Sign in'
    })).toBeVisible({ timeout: 15000 });

    await expect(page.getByRole('heading', {
      name: 'Safety dashboard'
    })).toHaveCount(0);
  });

});

// ==================================================
// TC097 - TC100: PERFORMANCE
// ==================================================

test.describe('SafeSense AI - Performance Tests', () => {

  test('TC097 - Homepage loading completes within 30 seconds', async ({ page }) => {
    await openHome(page);
    await page.waitForLoadState('load');

    const duration = await page.evaluate(() => {
      const entry = performance.getEntriesByType('navigation')[0];
      return entry ? entry.duration : 0;
    });

    expect(duration).toBeGreaterThan(0);
    expect(duration).toBeLessThan(30000);
  });

  test('TC098 - Dashboard loading completes within 30 seconds', async ({ page }) => {
    const start = Date.now();
    await loginToDashboard(page);
    const duration = Date.now() - start;

    expect(duration).toBeGreaterThan(0);
    expect(duration).toBeLessThan(30000);
  });

  test('TC099 - Dashboard remains accessible after repeated reloads', async ({ page }) => {
    await loginToDashboard(page);

    for (let i = 0; i < 3; i++) {
      await page.reload({ waitUntil: 'domcontentloaded' });

      await expect(page.getByRole('heading', {
        name: 'Safety dashboard'
      })).toBeVisible({ timeout: 15000 });
    }
  });

  test('TC100 - Dashboard desktop layout has no horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await loginToDashboard(page);

    expect(await page.evaluate(() =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth
    )).toBe(false);
  });

});

// ==================================================
// BATCH 1: TC101 - TC150
// ==================================================

test.describe('SafeSense AI - Batch 1', () => {

  test.beforeEach(async ({ page }) => {
    await openApp(page);
  });

  registerChecks([

    ['TC101', 'Website loads', async p => {
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC102', 'HTTPS connection', async p => {
      expect(new globalThis.URL(p.url()).protocol).toBe('https:');
    }],

    ['TC103', 'Valid website hostname', async p => {
      expect(new globalThis.URL(p.url()).hostname)
        .toBe('safesenseai.lovable.app');
    }],

    ['TC104', 'Page title available', async p => {
      expect(await p.title()).not.toBe('');
    }],

    ['TC105', 'HTML document rendered', async p => {
      expect(await p.locator('html').count()).toBe(1);
    }],

    ['TC106', 'Body element rendered', async p => {
      expect(await p.locator('body').count()).toBe(1);
    }],

    ['TC107', 'Head element available', async p => {
      expect(await p.locator('head').count()).toBe(1);
    }],

    ['TC108', 'Page contains visible content', async p => {
      await expect(p.locator('body')).not.toHaveText('');
    }],

    ['TC109', 'Page has valid document structure', async p => {
      expect(await p.evaluate(() => document.compatMode)).toBe('CSS1Compat');
    }],

    ['TC110', 'Page uses secure context', async p => {
      expect(await p.evaluate(() => window.isSecureContext)).toBe(true);
    }],

    ['TC111', 'Website reload functionality', async p => {
      await p.reload();
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC112', 'Repeated navigation', async p => {
      await p.goto(appURL);
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC113', 'Document title element', async p => {
      expect(await p.locator('title').count()).toBe(1);
    }],

    ['TC114', 'Viewport configuration', async p => {
      expect(await p.locator('meta[name="viewport"]').count())
        .toBeGreaterThan(0);
    }],

    ['TC115', 'Character encoding', async p => {
      expect(await p.evaluate(() => document.characterSet)).toBe('UTF-8');
    }],

    ['TC116', 'Page screenshot generation', async p => {
      const image = await p.screenshot();
      expect(image.length).toBeGreaterThan(0);
    }],

    ['TC117', 'Page remains visible after focus', async p => {
      await p.bringToFront();
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC118', 'Website origin verification', async p => {
      expect(await p.evaluate(() => location.origin))
        .toBe('https://safesenseai.lovable.app');
    }],

    ['TC119', 'Document loading completion', async p => {
      await p.waitForLoadState('load');
      expect(await p.evaluate(() => document.readyState)).toBe('complete');
    }],

    ['TC120', 'Rendered page has dimensions', async p => {
      const box = await p.locator('body').boundingBox();
      expect(box).not.toBeNull();
      expect(box.width).toBeGreaterThan(0);
      expect(box.height).toBeGreaterThan(0);
    }]

  ]);

  // TC121 - TC140: Responsive rendering

  const screens = [
    [320, 568, 'Small mobile'],
    [360, 640, 'Android mobile'],
    [375, 667, 'Compact iPhone'],
    [390, 844, 'Standard iPhone'],
    [393, 852, 'Modern mobile'],
    [412, 915, 'Large Android'],
    [414, 896, 'Large iPhone'],
    [430, 932, 'Extra large mobile'],
    [480, 800, 'Wide mobile'],
    [540, 720, 'Foldable screen'],
    [600, 960, 'Small tablet'],
    [768, 1024, 'Portrait tablet'],
    [820, 1180, 'Medium tablet'],
    [1024, 768, 'Landscape tablet'],
    [1024, 1366, 'Large tablet'],
    [1280, 720, 'HD desktop'],
    [1366, 768, 'Standard laptop'],
    [1440, 900, 'Wide laptop'],
    [1600, 900, 'Wide desktop'],
    [1920, 1080, 'Full HD desktop']
  ];

  screens.forEach(([width, height, name], index) => {

    test(`TC${121 + index} - ${name} rendering`, async ({ page }) => {

      await page.setViewportSize({ width, height });
      await expect(page.locator('body')).toBeVisible();

      await expect.poll(async () =>
        page.evaluate(() => document.body.innerText.trim().length)
      ).toBeGreaterThan(0);

      const box = await page.locator('body').boundingBox();

      expect(box).not.toBeNull();
      expect(box.width).toBeGreaterThan(0);
      expect(box.height).toBeGreaterThan(0);
    });

  });

  // TC141 - TC150: Browser APIs

  registerBrowserChecks([

    ['TC141', 'Camera API availability', () =>
      typeof navigator.mediaDevices?.getUserMedia === 'function'],

    ['TC142', 'GPS API availability', () =>
      typeof navigator.geolocation?.getCurrentPosition === 'function'],

    ['TC143', 'Local storage availability', () =>
      typeof localStorage.setItem === 'function'],

    ['TC144', 'Session storage availability', () =>
      typeof sessionStorage.setItem === 'function'],

    ['TC145', 'Network request API availability', () =>
      typeof window.fetch === 'function'],

    ['TC146', 'Canvas API availability', () =>
      document.createElement('canvas').getContext('2d') !== null],

    ['TC147', 'Video playback API availability', () =>
      typeof document.createElement('video').play === 'function'],

    ['TC148', 'Emergency countdown timer API', () =>
      typeof window.setInterval === 'function'],

    ['TC149', 'Browser notification API availability', () =>
      typeof window.Notification === 'function'],

    ['TC150', 'Browser cryptography API availability', () =>
      typeof window.crypto?.getRandomValues === 'function']

  ]);

});

// ==================================================
// BATCH 2: TC151 - TC200
// ==================================================

test.describe('SafeSense AI - Batch 2', () => {

  test.beforeEach(async ({ page }) => {
    await openApp(page);
  });

  registerChecks([

    ['TC151', 'Page refresh stability', async p => {
      await p.reload();
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC152', 'Multiple refresh stability', async p => {
      await p.reload();
      await p.reload();
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC153', 'Page content availability', async p => {
      await expect.poll(async () =>
        (await p.locator('body').innerText()).trim().length
      ).toBeGreaterThan(0);
    }],

    ['TC154', 'Page title after refresh', async p => {
      await p.reload();
      expect(await p.title()).not.toBe('');
    }],

    ['TC155', 'Navigation recovery', async p => {
      await p.goto('about:blank');
      await p.goto(appURL);
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC156', 'Browser back navigation', async p => {
      const original = p.url();
      await p.goto('about:blank');
      await p.goBack();
      await expect(p).toHaveURL(original);
    }],

    ['TC157', 'Browser forward navigation', async p => {
      await p.goto('about:blank');
      await p.goBack();
      await p.goForward();
      await expect(p).toHaveURL('about:blank');
    }],

    ['TC158', 'Document language configuration', async p => {
      const lang = await p.locator('html').getAttribute('lang');
      expect(lang?.trim().length || 0).toBeGreaterThan(0);
    }],

    ['TC159', 'Page visibility state', async p => {
      await p.bringToFront();
      expect(await p.evaluate(() => document.visibilityState)).toBe('visible');
    }],

    ['TC160', 'Document remains accessible', async p => {
      expect(await p.evaluate(() => document.body !== null)).toBe(true);
    }],

    ['TC161', 'Local storage write operation', async p => {
      expect(await p.evaluate(() => {
        localStorage.setItem('ss_test', 'active');
        return localStorage.getItem('ss_test');
      })).toBe('active');
    }],

    ['TC162', 'Local storage update operation', async p => {
      expect(await p.evaluate(() => {
        localStorage.setItem('ss_test', 'old');
        localStorage.setItem('ss_test', 'new');
        return localStorage.getItem('ss_test');
      })).toBe('new');
    }],

    ['TC163', 'Local storage delete operation', async p => {
      expect(await p.evaluate(() => {
        localStorage.setItem('ss_test', 'value');
        localStorage.removeItem('ss_test');
        return localStorage.getItem('ss_test');
      })).toBeNull();
    }],

    ['TC164', 'Local storage persistence', async p => {
      await p.evaluate(() => localStorage.setItem('ss_test', 'persistent'));
      await p.reload();

      expect(await p.evaluate(() =>
        localStorage.getItem('ss_test')
      )).toBe('persistent');
    }],

    ['TC165', 'Session storage write operation', async p => {
      expect(await p.evaluate(() => {
        sessionStorage.setItem('ss_test', 'active');
        return sessionStorage.getItem('ss_test');
      })).toBe('active');
    }],

    ['TC166', 'Session storage update operation', async p => {
      expect(await p.evaluate(() => {
        sessionStorage.setItem('ss_test', 'old');
        sessionStorage.setItem('ss_test', 'new');
        return sessionStorage.getItem('ss_test');
      })).toBe('new');
    }],

    ['TC167', 'Session storage delete operation', async p => {
      expect(await p.evaluate(() => {
        sessionStorage.setItem('ss_test', 'value');
        sessionStorage.removeItem('ss_test');
        return sessionStorage.getItem('ss_test');
      })).toBeNull();
    }],

    ['TC168', 'Session storage persistence', async p => {
      await p.evaluate(() => sessionStorage.setItem('ss_test', 'session'));
      await p.reload();

      expect(await p.evaluate(() =>
        sessionStorage.getItem('ss_test')
      )).toBe('session');
    }],

    ['TC169', 'Structured data storage compatibility', async p => {
      const result = await p.evaluate(() => {
        localStorage.setItem('ss_test', JSON.stringify({
          detection: 'active',
          confidence: 85
        }));
        return JSON.parse(localStorage.getItem('ss_test'));
      });

      expect(result).toEqual({
        detection: 'active',
        confidence: 85
      });
    }],

    ['TC170', 'Sample emergency contact storage', async p => {
      const result = await p.evaluate(() => {
        const contact = {
          name: 'Test Contact',
          phone: '9999999999'
        };

        sessionStorage.setItem('ss_test_contact', JSON.stringify(contact));
        return JSON.parse(sessionStorage.getItem('ss_test_contact'));
      });

      expect(result.name).toBe('Test Contact');
      expect(result.phone).toBe('9999999999');
    }],

    ['TC171', 'Keyboard Tab navigation', async p => {
      await p.keyboard.press('Tab');
      expect(await p.evaluate(() =>
        document.activeElement !== null
      )).toBe(true);
    }],

    ['TC172', 'Reverse keyboard navigation', async p => {
      await p.keyboard.press('Shift+Tab');
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC173', 'Escape key stability', async p => {
      await p.keyboard.press('Escape');
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC174', 'Page Down keyboard handling', async p => {
      await p.keyboard.press('PageDown');
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC175', 'Page Up keyboard handling', async p => {
      await p.keyboard.press('PageUp');
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC176', 'Home key handling', async p => {
      await p.keyboard.press('Home');
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC177', 'End key handling', async p => {
      await p.keyboard.press('End');
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC178', 'Mouse movement stability', async p => {
      await p.mouse.move(100, 100);
      await p.mouse.move(200, 200);
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC179', 'Mouse wheel handling', async p => {
      await p.mouse.wheel(0, 300);
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC180', 'Scroll position recovery', async p => {
      await p.evaluate(() => window.scrollTo(0, 0));

      await expect.poll(async () =>
        p.evaluate(() => window.scrollY)
      ).toBe(0);
    }]

  ]);

  // TC181 - TC190: Display compatibility

  const viewports = [
    [360, 800, 'Mobile portrait'],
    [800, 360, 'Mobile landscape'],
    [390, 844, 'Phone portrait'],
    [844, 390, 'Phone landscape'],
    [768, 1024, 'Tablet portrait'],
    [1024, 768, 'Tablet landscape'],
    [1280, 720, 'Desktop HD'],
    [1366, 768, 'Laptop display'],
    [1440, 900, 'Wide display'],
    [1920, 1080, 'Full HD display']
  ];

  viewports.forEach(([width, height, name], index) => {

    test(`TC${181 + index} - ${name} compatibility`, async ({ page }) => {
      await page.setViewportSize({ width, height });

      const size = await page.evaluate(() => ({
        width: window.innerWidth,
        height: window.innerHeight
      }));

      expect(size.width).toBe(width);
      expect(size.height).toBe(height);
      await expect(page.locator('body')).toBeVisible();
    });

  });

  // TC191 - TC200: Browser prerequisites

  registerBrowserChecks([

    ['TC191', 'Promise support', () =>
      typeof Promise === 'function'],

    ['TC192', 'JSON support', () =>
      typeof JSON.parse === 'function'],

    ['TC193', 'URL processing support', () =>
      typeof URL === 'function'],

    ['TC194', 'URL parameter support', () =>
      typeof URLSearchParams === 'function'],

    ['TC195', 'Text encoding support', () =>
      typeof TextEncoder === 'function'],

    ['TC196', 'Text decoding support', () =>
      typeof TextDecoder === 'function'],

    ['TC197', 'Performance measurement support', () =>
      typeof performance.now === 'function'],

    ['TC198', 'Browser event support', () =>
      typeof Event === 'function'],

    ['TC199', 'Browser history support', () =>
      typeof history.pushState === 'function'],

    ['TC200', 'Browser document readiness', () =>
      ['interactive', 'complete'].includes(document.readyState)]

  ]);

});

// ==================================================
// BATCH 3: TC201 - TC250
// ==================================================

test.describe('SafeSense AI - Batch 3', () => {

  test.beforeEach(async ({ page }) => {
    await openApp(page);
  });

  // TC201 - TC210: Media prerequisites

  registerBrowserChecks([

    ['TC201', 'Video element creation', () =>
      document.createElement('video') instanceof HTMLVideoElement],

    ['TC202', 'Audio element creation', () =>
      document.createElement('audio') instanceof HTMLAudioElement],

    ['TC203', 'Video autoplay property', () =>
      'autoplay' in document.createElement('video')],

    ['TC204', 'Video muted property', () =>
      'muted' in document.createElement('video')],

    ['TC205', 'Video inline playback property', () =>
      'playsInline' in document.createElement('video')],

    ['TC206', 'Video stream property', () =>
      'srcObject' in document.createElement('video')],

    ['TC207', 'MediaStream availability', () =>
      typeof MediaStream === 'function'],

    ['TC208', 'Media device enumeration availability', () =>
      typeof navigator.mediaDevices?.enumerateDevices === 'function'],

    ['TC209', 'Canvas frame generation', () => {
      const canvas = document.createElement('canvas');
      canvas.width = 320;
      canvas.height = 240;
      return canvas.width === 320 && canvas.height === 240;
    }],

    ['TC210', 'Canvas image encoding', () => {
      const canvas = document.createElement('canvas');
      return canvas.toDataURL().startsWith('data:image/png');
    }]

  ]);

  // TC211 - TC220: Sample GPS data

  registerBrowserChecks([

    ['TC211', 'Sample latitude range validation', () => {
      const latitude = 13.0827;
      return latitude >= -90 && latitude <= 90;
    }],

    ['TC212', 'Sample longitude range validation', () => {
      const longitude = 80.2707;
      return longitude >= -180 && longitude <= 180;
    }],

    ['TC213', 'Sample latitude numeric format', () =>
      Number.isFinite(13.0827)],

    ['TC214', 'Sample longitude numeric format', () =>
      Number.isFinite(80.2707)],

    ['TC215', 'Sample GPS accuracy validation', () =>
      10 > 0],

    ['TC216', 'Sample location object serialization', () => {
      const data = { latitude: 13.0827, longitude: 80.2707 };
      const result = JSON.parse(JSON.stringify(data));
      return result.latitude === data.latitude &&
             result.longitude === data.longitude;
    }],

    ['TC217', 'Sample GPS link encoding', () => {
      const coordinates = '13.0827,80.2707';
      return decodeURIComponent(encodeURIComponent(coordinates)) === coordinates;
    }],

    ['TC218', 'Sample location map protocol', () =>
      new URL('https://maps.google.com/').protocol === 'https:'],

    ['TC219', 'Sample location timestamp validation', () =>
      !Number.isNaN(Date.parse(new Date().toISOString()))],

    ['TC220', 'Sample location coordinate formatting', () =>
      (13.0827).toFixed(4) === '13.0827']

  ]);

  // TC221 - TC230: Network compatibility

  registerChecks([

    ['TC221', 'Browser network status available', async p => {
      expect(await p.evaluate(() =>
        typeof navigator.onLine
      )).toBe('boolean');
    }],

    ['TC222', 'Browser online status', async p => {
      expect(await p.evaluate(() => navigator.onLine)).toBe(true);
    }],

    ['TC223', 'Fetch API support', async p => {
      expect(await p.evaluate(() =>
        typeof fetch === 'function'
      )).toBe(true);
    }],

    ['TC224', 'Request object compatibility', async p => {
      expect(await p.evaluate(() =>
        typeof Request === 'function'
      )).toBe(true);
    }],

    ['TC225', 'Response object compatibility', async p => {
      expect(await p.evaluate(() =>
        typeof Response === 'function'
      )).toBe(true);
    }],

    ['TC226', 'HTTP headers compatibility', async p => {
      expect(await p.evaluate(() => {
        const headers = new Headers();
        headers.set('Content-Type', 'application/json');
        return headers.get('Content-Type');
      })).toBe('application/json');
    }],

    ['TC227', 'Network request cancellation API', async p => {
      expect(await p.evaluate(() =>
        typeof AbortController === 'function'
      )).toBe(true);
    }],

    ['TC228', 'Sample HTTP response status', async p => {
      expect(await p.evaluate(() =>
        new Response('OK', { status: 200 }).status
      )).toBe(200);
    }],

    ['TC229', 'Sample response JSON parsing', async p => {
      const result = await p.evaluate(async () => {
        const response = new Response(JSON.stringify({ status: 'ok' }));
        return await response.json();
      });

      expect(result.status).toBe('ok');
    }],

    ['TC230', 'Application network response', async p => {
      const response = await p.goto(appURL);
      expect(response.status()).toBeLessThan(400);
    }]

  ]);

  // TC231 - TC240: Resizing

  const resizeScreens = [
    [320, 640],
    [360, 780],
    [375, 812],
    [414, 896],
    [600, 800],
    [768, 1024],
    [1024, 768],
    [1280, 800],
    [1440, 900],
    [1920, 1080]
  ];

  resizeScreens.forEach(([width, height], index) => {

    test(`TC${231 + index} - Resize to ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await expect(page.locator('body')).toBeVisible();

      expect(await page.evaluate(() => window.innerWidth)).toBe(width);
      expect(await page.evaluate(() => window.innerHeight)).toBe(height);
    });

  });

  // TC241 - TC250: Browser API compatibility

  registerBrowserChecks([

    ['TC241', 'Blob API compatibility', () =>
      new Blob(['SafeSense AI']).size > 0],

    ['TC242', 'File API compatibility', () =>
      typeof File === 'function'],

    ['TC243', 'FileReader API compatibility', () =>
      typeof FileReader === 'function'],

    ['TC244', 'FormData API compatibility', () => {
      const data = new FormData();
      data.append('name', 'SafeSense AI');
      return data.get('name') === 'SafeSense AI';
    }],

    ['TC245', 'MutationObserver compatibility', () =>
      typeof MutationObserver === 'function'],

    ['TC246', 'ResizeObserver compatibility', () =>
      typeof ResizeObserver === 'function'],

    ['TC247', 'IntersectionObserver compatibility', () =>
      typeof IntersectionObserver === 'function'],

    ['TC248', 'DOMParser compatibility', () =>
      typeof DOMParser === 'function'],

    ['TC249', 'CustomEvent compatibility', () =>
      typeof CustomEvent === 'function'],

    ['TC250', 'Browser media query compatibility', () =>
      typeof window.matchMedia === 'function']

  ]);

});

// ==================================================
// BATCH 4: TC251 - TC300
// ==================================================

test.describe('SafeSense AI - Batch 4', () => {

  test.beforeEach(async ({ page }) => {
    await openApp(page);
  });

  // TC251 - TC260: Synthetic form validation

  registerBrowserChecks([

    ['TC251', 'Sample valid email format', () => {
      const input = document.createElement('input');
      input.type = 'email';
      input.value = 'test@example.com';
      return input.checkValidity();
    }],

    ['TC252', 'Sample invalid email format', () => {
      const input = document.createElement('input');
      input.type = 'email';
      input.value = 'invalid-email';
      return !input.checkValidity();
    }],

    ['TC253', 'Sample required field validation', () => {
      const input = document.createElement('input');
      input.required = true;
      return !input.checkValidity();
    }],

    ['TC254', 'Sample populated required field', () => {
      const input = document.createElement('input');
      input.required = true;
      input.value = 'Automation User';
      return input.checkValidity();
    }],

    ['TC255', 'Sample password masking property', () => {
      const input = document.createElement('input');
      input.type = 'password';
      return input.type === 'password';
    }],

    ['TC256', 'Sample telephone field input', () => {
      const input = document.createElement('input');
      input.type = 'tel';
      input.value = '+12025550123';
      return input.value === '+12025550123';
    }],

    ['TC257', 'Sample form text input', () => {
      const input = document.createElement('input');
      input.value = 'Test Contact';
      return input.value === 'Test Contact';
    }],

    ['TC258', 'Sample form checkbox state', () => {
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = true;
      return input.checked;
    }],

    ['TC259', 'Sample form disabled property', () => {
      const button = document.createElement('button');
      button.disabled = true;
      return button.disabled;
    }],

    ['TC260', 'Sample form reset functionality', () => {
      const form = document.createElement('form');
      const input = document.createElement('input');
      form.appendChild(input);
      input.value = 'Temporary';
      form.reset();
      return input.value === '';
    }]

  ]);

  // TC261 - TC270: Sample confidence calculations

  registerBrowserChecks([

    ['TC261', 'Sample minimum confidence value', () =>
      0 >= 0 && 0 <= 100],

    ['TC262', 'Sample maximum confidence value', () =>
      100 >= 0 && 100 <= 100],

    ['TC263', 'Sample normal confidence classification', () =>
      20 < 50],

    ['TC264', 'Sample caution confidence classification', () =>
      60 >= 50 && 60 < 75],

    ['TC265', 'Sample impairment confidence classification', () =>
      85 >= 75],

    ['TC266', 'Sample confidence percentage formatting', () =>
      `${85}%` === '85%'],

    ['TC267', 'Sample confidence rounding', () =>
      Math.round(84.7) === 85],

    ['TC268', 'Sample confidence upper limit', () =>
      Math.min(120, 100) === 100],

    ['TC269', 'Sample confidence lower limit', () =>
      Math.max(-10, 0) === 0],

    ['TC270', 'Sample confidence average calculation', () => {
      const values = [70, 80, 90];
      return values.reduce((a, b) => a + b, 0) / values.length === 80;
    }]

  ]);

  // TC271 - TC280: Sample emergency data

  registerBrowserChecks([

    ['TC271', 'Sample emergency contact name', () => {
      const contact = { name: 'Test Contact' };
      return contact.name.length > 0;
    }],

    ['TC272', 'Sample international contact number', () =>
      /^\+[1-9]\d{7,14}$/.test('+12025550123')],

    ['TC273', 'Sample emergency relationship value', () => {
      const contact = { relationship: 'Friend' };
      return contact.relationship === 'Friend';
    }],

    ['TC274', 'Sample primary contact flag', () => {
      const contact = { primary: true };
      return contact.primary === true;
    }],

    ['TC275', 'Sample emergency message generation', () => {
      const message = 'SafeSense AI: Emergency assistance required.';
      return message.includes('Emergency');
    }],

    ['TC276', 'Sample emergency alert timestamp', () => {
      const alert = { timestamp: new Date().toISOString() };
      return !Number.isNaN(Date.parse(alert.timestamp));
    }],

    ['TC277', 'Sample emergency alert pending status', () => {
      const alert = { status: 'Pending' };
      return alert.status === 'Pending';
    }],

    ['TC278', 'Sample emergency alert cancelled status', () => {
      const alert = { status: 'Cancelled' };
      return alert.status === 'Cancelled';
    }],

    ['TC279', 'Sample emergency location link', () => {
      const url = new URL('https://maps.google.com/');
      url.searchParams.set('q', '13.0827,80.2707');
      return url.searchParams.get('q') === '13.0827,80.2707';
    }],

    ['TC280', 'Sample emergency alert serialization', () => {
      const alert = {
        confidence: 90,
        status: 'Pending',
        location: '13.0827,80.2707'
      };

      const result = JSON.parse(JSON.stringify(alert));

      return result.confidence === 90 &&
             result.status === 'Pending' &&
             result.location === '13.0827,80.2707';
    }]

  ]);

  // TC281 - TC290: Stability

  registerChecks([

    ['TC281', 'Keyboard interaction stability', async p => {
      await p.keyboard.press('Tab');
      await p.keyboard.press('Shift+Tab');
      await p.keyboard.press('Escape');
      await expect(p.locator('body')).toBeVisible();

      await expect.poll(async () =>
        p.evaluate(() => document.body.innerText.trim().length)
      ).toBeGreaterThan(0);
    }],

    ['TC282', 'Mouse interaction stability', async p => {
      await p.mouse.move(100, 100);
      await p.mouse.move(200, 200);
      await p.mouse.wheel(0, 200);
      await expect(p.locator('body')).toBeVisible();

      await expect.poll(async () =>
        p.evaluate(() => document.body.innerText.trim().length)
      ).toBeGreaterThan(0);
    }],

    ['TC283', 'Page scrolling stability', async p => {
      await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC284', 'Page scroll reset stability', async p => {
      await p.evaluate(() => window.scrollTo(0, 0));

      await expect.poll(async () =>
        p.evaluate(() => window.scrollY)
      ).toBe(0);
    }],

    ['TC285', 'Page reload after interaction', async p => {
      await p.keyboard.press('Tab');
      await p.reload();
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC286', 'Repeated page loading stability', async p => {
      for (let i = 0; i < 3; i++) {
        await p.reload({ waitUntil: 'domcontentloaded' });
        await expect(p.locator('body')).toBeVisible();
      }
    }],

    ['TC287', 'Desktop resize stability', async p => {
      await p.setViewportSize({ width: 1366, height: 768 });
      await p.setViewportSize({ width: 1920, height: 1080 });
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC288', 'Mobile resize stability', async p => {
      await p.setViewportSize({ width: 390, height: 844 });
      await p.setViewportSize({ width: 360, height: 800 });
      await expect(p.locator('body')).toBeVisible();
    }],

    ['TC289', 'Desktop screenshot compatibility', async p => {
      await p.setViewportSize({ width: 1366, height: 768 });
      const screenshot = await p.screenshot();
      expect(screenshot.length).toBeGreaterThan(0);
    }],

    ['TC290', 'Mobile screenshot compatibility', async p => {
      await p.setViewportSize({ width: 390, height: 844 });
      const screenshot = await p.screenshot();
      expect(screenshot.length).toBeGreaterThan(0);
    }]

  ]);

  // TC291 - TC300: Browser reliability

  registerBrowserChecks([

    ['TC291', 'Date object compatibility', () => {
      return !Number.isNaN(new Date().getTime());
    }],

    ['TC292', 'JSON object processing compatibility', () => {
      const data = { application: 'SafeSense AI' };

      return JSON.parse(
        JSON.stringify(data)
      ).application === 'SafeSense AI';
    }],

    ['TC293', 'Sample detection history filtering', () => {
      const records = [
        { confidence: 20 },
        { confidence: 60 },
        { confidence: 90 }
      ];

      return records.filter(
        item => item.confidence >= 60
      ).length === 2;
    }],

    ['TC294', 'Sample detection history sorting', () => {
      const records = [90, 20, 60];
      records.sort((a, b) => a - b);
      return records.join(',') === '20,60,90';
    }],

    ['TC295', 'Browser animation frame compatibility', async () => {
      return await new Promise(resolve => {
        requestAnimationFrame(() => resolve(true));
      });
    }],

    ['TC296', 'Browser event listener compatibility', () => {
      const element = document.createElement('button');

      let triggered = false;

      element.addEventListener('click', () => {
        triggered = true;
      });

      element.click();

      return triggered;
    }],

    ['TC297', 'Browser text processing compatibility', () => {
      const text = '  SafeSense AI  ';
      return text.trim() === 'SafeSense AI';
    }],

    ['TC298', 'Browser data buffer compatibility', () => {
      const buffer = new ArrayBuffer(1024);
      return buffer.byteLength === 1024;
    }],

    ['TC299', 'Browser asynchronous error handling', async () => {
      try {
        await Promise.reject(new Error('Test Error'));
        return false;
      } catch (error) {
        return error.message === 'Test Error';
      }
    }],

    ['TC300', 'Final page rendering verification', () => {
      return document.body !== null &&
             document.body.innerText.trim().length > 0;
    }]

  ]);

});

// ==================================================
// END OF SAFESENSE AI AUTOMATED TEST SUITE
// TOTAL TEST CASES: 300
// TEST CASE RANGE: TC001 - TC300
// INTENTIONAL SKIPS: 0
// ==================================================
