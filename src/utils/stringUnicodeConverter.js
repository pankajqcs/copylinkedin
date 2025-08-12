const BOLD_MAP = {
    A: '𝗔', B: '𝗕', C: '𝗖', D: '𝗗', E: '𝗘', F: '𝗙', G: '𝗚', H: '𝗛', I: '𝗜',
    J: '𝗝', K: '𝗞', L: '𝗟', M: '𝗠', N: '𝗡', O: '𝗢', P: '𝗣', Q: '𝗤', R: '𝗥',
    S: '𝗦', T: '𝗧', U: '𝗨', V: '𝗩', W: '𝗪', X: '𝗫', Y: '𝗬', Z: '𝗭',
    a: '𝗮', b: '𝗯', c: '𝗰', d: '𝗱', e: '𝗲', f: '𝗳', g: '𝗴', h: '𝗵', i: '𝗶',
    j: '𝗷', k: '𝗸', l: '𝗹', m: '𝗺', n: '𝗻', o: '𝗼', p: '𝗽', q: '𝗾', r: '𝗿',
    s: '𝘀', t: '𝘁', u: '𝘂', v: '𝘃', w: '𝘄', x: '𝘅', y: '𝘆', z: '𝘇',
    0: '𝟬', 1: '𝟭', 2: '𝟮', 3: '𝟯', 4: '𝟰', 5: '𝟱', 6: '𝟲', 7: '𝟳', 8: '𝟴', 9: '𝟵'
};

const ITALIC_MAP = {
    A: '𝘈', B: '𝘉', C: '𝘊', D: '𝘋', E: '𝘌', F: '𝘍', G: '𝘎', H: '𝘏', I: '𝘐',
    J: '𝘑', K: '𝘒', L: '𝘓', M: '𝘔', N: '𝘕', O: '𝘖', P: '𝘗', Q: '𝘘', R: '𝘙',
    S: '𝘚', T: '𝘛', U: '𝘜', V: '𝘝', W: '𝘞', X: '𝘟', Y: '𝘠', Z: '𝘡',
    a: '𝘢', b: '𝘣', c: '𝘤', d: '𝘥', e: '𝘦', f: '𝘧', g: '𝘨', h: '𝘩', i: '𝘪',
    j: '𝘫', k: '𝘬', l: '𝘭', m: '𝘮', n: '𝘯', o: '𝘰', p: '𝘱', q: '𝘲', r: '𝘳',
    s: '𝘴', t: '𝘵', u: '𝘶', v: '𝘷', w: '𝘸', x: '𝘹', y: '𝘺', z: '𝘻'
};

const BOLD_ITALIC_MAP = {
    A: '𝑨', B: '𝑩', C: '𝑪', D: '𝑫', E: '𝑬', F: '𝑭', G: '𝑮', H: '𝑯', I: '𝑰',
    J: '𝑱', K: '𝑲', L: '𝑳', M: '𝑴', N: '𝑵', O: '𝑶', P: '𝑷', Q: '𝑸', R: '𝑹',
    S: '𝑺', T: '𝑻', U: '𝑼', V: '𝑽', W: '𝑾', X: '𝑿', Y: '𝒀', Z: '𝒁',
    a: '𝒂', b: '𝒃', c: '𝒄', d: '𝒅', e: '𝒆', f: '𝒇', g: '𝒈', h: '𝒉', i: '𝒊',
    j: '𝒋', k: '𝒌', l: '𝒍', m: '𝒎', n: '𝒏', o: '𝒐', p: '𝒑', q: '𝒒', r: '𝒓',
    s: '𝒔', t: '𝒕', u: '𝒖', v: '𝒗', w: '𝒘', x: '𝒙', y: '𝒚', z: '𝒛'
};

const MONOSPACE_MAP = {
    A: '𝙰', B: '𝙱', C: '𝙲', D: '𝙳', E: '𝙴', F: '𝙵', G: '𝙶', H: '𝙷', I: '𝙸',
    J: '𝙹', K: '𝙺', L: '𝙻', M: '𝙼', N: '𝙽', O: '𝙾', P: '𝙿', Q: '𝚀', R: '𝚁',
    S: '𝚂', T: '𝚃', U: '𝚄', V: '𝚅', W: '𝚆', X: '𝚇', Y: '𝚈', Z: '𝚉',
    a: '𝚊', b: '𝚋', c: '𝚌', d: '𝚍', e: '𝚎', f: '𝚏', g: '𝚐', h: '𝚑', i: '𝚒',
    j: '𝚓', k: '𝚔', l: '𝚕', m: '𝚖', n: '𝚗', o: '𝚘', p: '𝚙', q: '𝚚', r: '𝚛',
    s: '𝚜', t: '𝚝', u: '𝚞', v: '𝚟', w: '𝚠', x: '𝚡', y: '𝚢', z: '𝚣'
};

const SANSSERIF_MAP = {
    A: '𝖠', B: '𝖡', C: '𝖢', D: '𝖣', E: '𝖤', F: '𝖥', G: '𝖦', H: '𝖧', I: '𝖨',
    J: '𝖩', K: '𝖪', L: '𝖫', M: '𝖬', N: '𝖭', O: '𝖮', P: '𝖯', Q: '𝖰', R: '𝖱',
    S: '𝖲', T: '𝖳', U: '𝖴', V: '𝖵', W: '𝖶', X: '𝖷', Y: '𝖸', Z: '𝖹',
    a: '𝖺', b: '𝖻', c: '𝖼', d: '𝖽', e: '𝖾', f: '𝖿', g: '𝗀', h: '𝗁', i: '𝗂',
    j: '𝗃', k: '𝗄', l: '𝗅', m: '𝗆', n: '𝗇', o: '𝗈', p: '𝗉', q: '𝗊', r: '𝗋',
    s: '𝗌', t: '𝗍', u: '𝗎', v: '𝗏', w: '𝗐', x: '𝗑', y: '𝗒', z: '𝗓',
    0: '𝟢', 1: '𝟣', 2: '𝟤', 3: '𝟥', 4: '𝟦', 5: '𝟧', 6: '𝟨', 7: '𝟩', 8: '𝟪', 9: '𝟫'
};

const BULLET_MAP = {
    // Disc bullets (solid)
    disc: '•', // U+2022
    circle: '◦', // U+25E6 (white circle)
    square: '▪', // U+25AA
    // Numeric variants
    numeric: {
        1: '➊', // U+278A
        2: '➋', // U+278B
        3: '➌', // U+278C
        4: '➍', // U+278D
        5: '➎', // U+278E
        6: '➏', // U+278F
        7: '➐', // U+2790
        8: '➑', // U+2791
        9: '➒', // U+2792
        10: '➓' // U+2793
    }
};

function toDiscBullet(text) {
    return text.split('\n').map(line => `${BULLET_MAP.disc} ${line}`).join('\n');
}

function toCircleBullet(text) {
    return text.split('\n').map(line => `${BULLET_MAP.circle} ${line}`).join('\n');
}

function toNumericBullet(text) {
    return text.split('\n')
        .map((line, index) => {
            const num = index + 1;
            const bullet = BULLET_MAP.numeric[num] || `${num}.`;
            return `${bullet} ${line}`;
        })
        .join('\n');
}

function toBold(text) {
    return [...text].map(char => BOLD_MAP[char] || char).join('');
}

function toItalic(text) {
    return [...text].map(char => ITALIC_MAP[char] || char).join('');
}

function toBoldItalic(text) {
    return [...text].map(char => BOLD_ITALIC_MAP[char] || char).join('');
}

function toUnderline(text) {
    return [...text].map(char => (SANSSERIF_MAP[char] || char) + '\u0332').join('');
}

function toStrikethrough(text) {
    // Use Mathematical Monospace + Combining Stroke (U+0336) for better effect
    return [...text].map(char => (MONOSPACE_MAP[char] || char) + '\u0336').join('');
}

function convertListsToPlainText(html) {

    let result = html.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (_, content) => {
        return content.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, item) => {
        return `• ${item.trim()}\n`;
        });
    });


    result = result.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_, content) => {
        let counter = 1;
        return content.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, item) => {
        return `${counter++}. ${item.trim()}\n`;
        });
    });

    return result;
}

export function convertToLinkedInFormat(html) {
    return html
    .replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (_, content) => {
      return content.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, item) => {
        return `• ${item.trim()}\n`;
      });
    })
    .replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_, content) => {
      let counter = 1;
      return content.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, item) => {
        return `${counter++}. ${item.trim()}\n`;
      });
    })
        .replace(/<strong><em>(.*?)<\/em><\/strong>/gi, (_, text) => toBoldItalic(text))
        .replace(/<em><strong>(.*?)<\/strong><\/em>/gi, (_, text) => toBoldItalic(text))
        .replace(/<u>(.*?)<\/u>/gi, (_, text) => toUnderline(text))
        .replace(/<(s|strike)>(.*?)<\/\1>/gi, (_, __, text) => toStrikethrough(text))
        .replace(/<strong>(.*?)<\/strong>/gi, (_, text) => toBold(text))
        .replace(/<em>(.*?)<\/em>/gi, (_, text) => toItalic(text))
        .replace(/<p>|<\/p>/gi, '')
        .replace(/<\/?[^>]+(>|$)/g, '');
}