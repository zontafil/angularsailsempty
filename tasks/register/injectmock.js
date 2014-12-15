// load httpbackend mock and test Data for backendless development

module.exports = function (grunt) {
    grunt.registerTask('injectMock', [
        'sails-linker:mockBackend',
    ]);
};