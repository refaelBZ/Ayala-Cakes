import assert from 'node:assert/strict';
import { IncomingMessage, ServerResponse } from 'node:http';
import { Socket } from 'node:net';
import test from 'node:test';
import { blogPostPath, encodedPathSegment, slugFromParam } from './redirectPath.js';

const OLD = 'קינוח שוקולד דובאי';
const NEXT = 'קינוח-שוקולד-דובאי';
const ENCODED_NEXT = '%D7%A7%D7%99%D7%A0%D7%95%D7%97-%D7%A9%D7%95%D7%A7%D7%95%D7%9C%D7%93-%D7%93%D7%95%D7%91%D7%90%D7%99';

function locationHeader(value) {
  const res = new ServerResponse(new IncomingMessage(new Socket()));
  res.setHeader('Location', value);
  return res.getHeader('Location');
}

test('old Hebrew slug with spaces matches the stored previous slug', () => {
  const stored = OLD;
  assert.equal(slugFromParam(OLD), stored);
  assert.equal(slugFromParam(encodeURIComponent(OLD)), stored);
  assert.equal(slugFromParam('קינוח%20שוקולד%20דובאי'), stored);
  assert.equal(slugFromParam('%D7%A7%D7%99%D7%A0%D7%95%D7%97%20%D7%A9%D7%95%D7%A7%D7%95%D7%9C%D7%93%20%D7%93%D7%95%D7%91%D7%90%D7%99'), stored);
  assert.equal(slugFromParam('chocolate-cake'), 'chocolate-cake');
  assert.equal(slugFromParam('100%zz'), '100%zz');
});

test('renamed Hebrew slug redirects to an encoded Location', () => {
  const path = blogPostPath(NEXT);
  assert.equal(path, `/blog/${ENCODED_NEXT}`);
  assert.equal(decodeURIComponent(path), `/blog/${NEXT}`);
  assert.equal(locationHeader(path), path);
  assert.throws(() => locationHeader(`/blog/${NEXT}`), /Invalid character in header content/);
});

test('ASCII slugs stay readable and are valid Location values', () => {
  assert.equal(blogPostPath('chocolate-cake'), '/blog/chocolate-cake');
  assert.equal(encodedPathSegment('summer-workshop'), 'summer-workshop');
  assert.equal(locationHeader(blogPostPath('chocolate-cake')), '/blog/chocolate-cake');
});
