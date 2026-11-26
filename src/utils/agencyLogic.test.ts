import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND,
  FAQ_ITEMS,
  PORTFOLIO_PROJECTS,
  PRICING_PACKAGES,
  PROCESS_STEPS,
  SERVICES,
  WHY_CHOOSE_US,
} from '../data/siteData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  filterProjectsByCategory,
  generateEnquiryReference,
  validateEnquiryForm,
} from './agencyLogic';

test('site data matches upgraded agency structure and honesty rules', () => {
  assert.equal(SERVICES.length, 6);
  assert.equal(PROCESS_STEPS.length, 4);
  assert.equal(WHY_CHOOSE_US.length, 4);
  assert.equal(PRICING_PACKAGES.length, 3);
  assert.equal(FAQ_ITEMS.length, 6);
  assert.ok(PRICING_PACKAGES.every((pkg) => pkg.priceLabel === 'Request a Quote'));
  assert.ok(
    PORTFOLIO_PROJECTS.every(
      (project) =>
        (project.projectLabel === 'Demo Project' || project.projectLabel === 'Personal Project') &&
        project.technologies.length >= 2
    )
  );
});

test('filterProjectsByCategory returns all items for All and filters specific categories', () => {
  const all = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'All');
  assert.equal(all.length, PORTFOLIO_PROJECTS.length);

  const websites = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'Websites');
  assert.equal(websites.length, 2);
  assert.ok(websites.every((item) => item.category === 'Websites'));

  const aiProjects = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'AI & Automation');
  assert.equal(aiProjects.length, 3);
  assert.ok(aiProjects.every((item) => item.category === 'AI & Automation'));
});

test('validateEnquiryForm rejects empty or malformed inputs including budget', () => {
  const result = validateEnquiryForm({
    name: 'A',
    phone: '12345',
    email: 'invalid-email',
    service: '',
    budget: '',
    projectDetails: 'Short',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.service);
  assert.ok(result.errors.budget);
  assert.ok(result.errors.projectDetails);
});

test('validateEnquiryForm accepts valid enquiry payloads', () => {
  const result = validateEnquiryForm({
    name: 'Rohan Sharma',
    phone: '+91 93477 72851',
    email: 'rohan@example.com',
    service: 'AI & Automation',
    budget: 'Standard Business Build',
    projectDetails: 'We need an AI voice agent and a responsive website for our clinic.',
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('buildWhatsAppUrl and buildMailtoUrl include service and budget context', () => {
  const context = {
    name: 'Ananya',
    email: 'ananya@example.com',
    phone: '9876543210',
    service: 'Business Growth Package',
    budget: 'Not sure yet — Request a custom quote',
    projectDetails: 'Looking to redesign our business website and automate leads.',
  };

  assert.equal(BRAND.phoneDisplay, '9347772851');
  assert.equal(BRAND.email, 'infinitysoftwaresolutions0@gmail.com');

  const waUrl = buildWhatsAppUrl(BRAND.whatsappNumber, context);
  assert.ok(waUrl.startsWith('https://wa.me/919347772851?text='));
  const decodedWa = decodeURIComponent(waUrl.split('?text=')[1]);
  assert.match(decodedWa, /Infinity Software Solutions/);
  assert.match(decodedWa, /Name: Ananya/);
  assert.match(decodedWa, /Service Interested In: Business Growth Package/);
  assert.match(decodedWa, /Project Budget \/ Scope: Not sure yet/);

  const mailUrl = buildMailtoUrl(BRAND.email, context);
  assert.ok(mailUrl.startsWith('mailto:infinitysoftwaresolutions0@gmail.com?subject='));
  assert.match(decodeURIComponent(mailUrl), /Business Growth Package/);
});

test('generateEnquiryReference produces structured ISS reference id', () => {
  const ref = generateEnquiryReference(new Date('2026-11-25T10:00:00Z'));
  assert.match(ref, /^ISS-261125-\d{4}$/);
});
