// load httpbackend mock and test Data for backendless development

module.exports = function (grunt) {
    grunt.registerTask('injectEmptyMock', [
        'sails-linker:emptyMockBackend',
    ]);
};