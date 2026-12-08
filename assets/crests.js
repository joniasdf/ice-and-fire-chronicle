/* Original heraldic charges for the chronicle. Not copied artwork. */
(function () {
  var SHIELD = 'M32 3L54 12V34C54 47 45 57 32 62C19 57 10 47 10 34V12Z';
  var INNER = 'M32 8L49 15.2V33.5C49 44.2 42 52.2 32 56.2C22 52.2 15 44.2 15 33.5V15.2Z';

  var CRESTS = {
    targaryen: {
      field: '#1a0a0e', trim: '#e7c56a',
      charge: '<path fill="#dc2626" d="M24 42L10 30L22 36Z"/><path fill="#dc2626" d="M40 42L54 30L42 36Z"/><ellipse cx="32" cy="44" rx="8" ry="5.5" fill="#e11d2e"/><path fill="#e11d2e" d="M30 40L28 24L34 22L36 40Z"/><path fill="#e11d2e" d="M28 36L16 26L22 24L30 36Z"/><path fill="#e11d2e" d="M36 36L48 26L42 24L34 36Z"/><circle cx="32" cy="20" r="3.2" fill="#ef4444"/><circle cx="18" cy="24" r="2.6" fill="#ef4444"/><circle cx="46" cy="24" r="2.6" fill="#ef4444"/><circle cx="33.1" cy="19.2" r="0.7" fill="#f3d078"/><circle cx="19" cy="23.3" r="0.55" fill="#f3d078"/><circle cx="47" cy="23.3" r="0.55" fill="#f3d078"/>'
    },
    stark: {
      field: '#e7eef5', trim: '#64748b',
      charge: '<path fill="#1e293b" d="M22 22L17 12L27 23L32 15L37 23L47 12L42 22L44 35C44 46 39 53 32 55C25 53 20 46 20 35Z"/><circle cx="27" cy="33" r="1.5" fill="#7eb8da"/><circle cx="37" cy="33" r="1.5" fill="#7eb8da"/><path fill="#7eb8da" d="M32 36.5L29.2 41H34.8Z"/>'
    },
    lannister: {
      field: '#7f1d1d', trim: '#f3d078',
      charge: '<path fill="#f3d078" d="M32 15L36.2 22.2L44.5 19.8L40.2 27.6L48.5 32.2L40.2 36.6L44.2 44.6L36 40.4L32 49L28 40.4L19.8 44.6L23.8 36.6L15.5 32.2L23.8 27.6L19.5 19.8L27.8 22.2Z"/><circle cx="32" cy="32.5" r="6.4" fill="#7f1d1d" stroke="#f3d078" stroke-width="1.4"/><circle cx="29.6" cy="31.4" r="1" fill="#f3d078"/><circle cx="34.4" cy="31.4" r="1" fill="#f3d078"/><path d="M30.2 34.6h3.6" stroke="#f3d078" stroke-width="0.9" stroke-linecap="round"/>'
    },
    baratheon: {
      field: '#f6d98a', trim: '#1c1917',
      charge: '<path fill="#1c1917" d="M32 50c-2-6-4-10-7-14-5-3-9-9-8-16 4 4 6 7 9 9 0-6 3-12 5-16 1 6 2 11 2 16 0-5 1-10 5-16 2 4 5 5 9 9-1 7-5 13-10 16-3 4-4 8-5 12z"/><path fill="#1c1917" d="M24 46h16v3.2H24z"/>'
    },
    tyrell: {
      field: '#14532d', trim: '#d4af37',
      charge: '<g fill="#f3d078"><circle cx="32" cy="22" r="6.2"/><circle cx="22.5" cy="31" r="6.2"/><circle cx="41.5" cy="31" r="6.2"/><circle cx="26" cy="42" r="6.2"/><circle cx="38" cy="42" r="6.2"/></g><circle cx="32" cy="33" r="3.6" fill="#14532d"/><circle cx="32" cy="33" r="1.6" fill="#fde68a"/>'
    },
    martell: {
      field: '#c2410c', trim: '#fde68a',
      charge: '<g stroke="#9f1239" stroke-width="2.2" stroke-linecap="round"><path d="M30 22V16M30 48V42M18 34H12M48 34H42M21 25L17 21M43 43L39 39M21 43L17 47M43 25L39 21"/></g><circle cx="30" cy="34" r="8" fill="#9f1239"/><path d="M20 50L46 16" stroke="#fff7ed" stroke-width="3" stroke-linecap="round"/><path fill="#fff7ed" d="M46 16l-7 1.2 4.2 5.6z"/>'
    },
    greyjoy: {
      field: '#0c0a09', trim: '#d4af37',
      charge: '<g fill="#f3d078"><circle cx="32" cy="27" r="5"/><path d="M27.5 31C20 33 15 42 20 51c4-7 6-12 9-15z"/><path d="M36.5 31C44 33 49 42 44 51c-4-7-6-12-9-15z"/><path d="M26 29C16 24 12 34 16 43c6-6 8-8 11-9z"/><path d="M38 29C48 24 52 34 48 43c-6-6-8-8-11-9z"/><path d="M30 32c-1 8-1 14 0 20h4c1-6 1-12 0-20z"/></g>'
    },
    arryn: {
      field: '#1e3a5f', trim: '#e2e8f0',
      charge: '<path fill="#f8fafc" d="M16 40c8-16 24-16 32 0-10-7-22-7-32 0z"/><path fill="#f8fafc" d="M30 18c8-6 16-2 14 6-6-1-10 2-12 8-1-7-4-11-2-14z"/>'
    },
    tully: {
      field: '#1e3a5f', trim: '#e2e8f0',
      charge: '<path d="M32 3L54 12V34C54 47 45 57 32 62V3Z" fill="#7f1d1d"/><path d="' + SHIELD + '" fill="none" stroke="#e2e8f0" stroke-width="2"/><ellipse cx="33" cy="36" rx="11" ry="5.5" fill="#e2e8f0"/><path fill="#e2e8f0" d="M20 36l8-5 3 5-3 5z"/><circle cx="39" cy="35" r="1" fill="#1e3a5f"/>'
    },
    hightower: {
      field: '#334155', trim: '#e2e8f0',
      charge: '<path fill="#f8fafc" d="M26 51V28h12v23z"/><path fill="#f8fafc" d="M23 28h18L32 18z"/><rect x="30" y="33" width="4" height="7" fill="#334155"/><path fill="#f59e0b" d="M32 11c3.2 4 3.2 7.2 0 10.2-3.2-3-3.2-6.2 0-10.2z"/>'
    },
    velaryon: {
      field: '#0f3a46', trim: '#99f6e4',
      charge: '<path fill="#ecfeff" d="M42 16c-2 6-6 8-8 8 2 4 2 8-1 12 6 1 12-2 14-8 2-6 2-12 6-16-4 1-8 2-11 4z"/><path fill="#ecfeff" d="M33 36c-6 2-12 8-12 14 6-2 10-6 12-10 1-2 1-3 0-4z"/><circle cx="44" cy="16" r="2.3" fill="#ecfeff"/><circle cx="45" cy="15.4" r="0.6" fill="#0f3a46"/>'
    },
    others: {
      field: '#0b1220', trim: '#bae6fd',
      charge: '<path fill="#e0f2fe" d="M32 14l3.2 12.2L48 30l-12.8 3.8L32 50l-3.2-16.2L16 30l12.8-3.8z"/><path fill="#0b1220" d="M32 24l1.4 6.2L40 32l-6.6 1.8L32 42l-1.4-8.2L24 32l6.6-1.8z"/>'
    }
  };

  function shieldWrap(field, trim, charge) {
    return '<path d="' + SHIELD + '" fill="' + field + '" stroke="' + trim + '" stroke-width="2"/>'
      + '<path d="' + INNER + '" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>'
      + charge;
  }

  window.crestSVG = function (house, size) {
    var px = size || 20;
    var svg;
    if (house === 'convergence') {
      svg = '<path d="M32 3L10 12V34C10 47 19 57 32 62Z" fill="#1e3a4c"/>'
        + '<path d="M32 3L54 12V34C54 47 45 57 32 62Z" fill="#7f1d1d"/>'
        + '<path d="' + SHIELD + '" fill="none" stroke="#f3d078" stroke-width="2"/>'
        + '<path d="' + INNER + '" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>'
        + '<circle cx="32" cy="33" r="4" fill="#f3d078"/>';
    } else {
      var c = CRESTS[house] || CRESTS.others;
      svg = shieldWrap(c.field, c.trim, c.charge);
    }
    return '<svg class="crest" width="' + px + '" height="' + px + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + svg + '</svg>';
  };
})();
