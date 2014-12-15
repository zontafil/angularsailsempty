module.exports = function (grunt) {

    if (process.env.MOCK=='true') grunt.registerTask('default', [
        'compileAssets',
        'injectMock',
        'watch'
    ]);
    else grunt.registerTask('default', [
        'compileAssets',
        'injectEmptyMock',
        'watch'
    ]);
};
