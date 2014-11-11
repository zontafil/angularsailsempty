module.exports = function (grunt) {
        grunt.registerTask('default', [
            'compileAssets',
            'sails-linker:emptyMockBackend',
            'watch'
        ]);
        grunt.registerTask('mock', [
            'compileAssets',
            'sails-linker:mockBackend',
            'watch'
        ]);

        // grunt.registerTask('default', ['compileAssets', 'linkAssets',  'watch']);
};
