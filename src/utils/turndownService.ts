import TurndownService from 'turndown';

export const turndownService = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced'
});

// Configure standard rules if needed, but default might be enough.
// We can add specific keep/remove rules here.
turndownService.addRule('strikethrough', {
    filter: ['del', 's', 'strike'] as any,
    replacement: function (content) {
        return '~' + content + '~';
    }
});
