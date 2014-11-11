module.exports = function(grunt) {

    grunt.config.set('useminPrepare', {
        html: '.tmp/public/index.html',
        options: {
          dest: '.tmp/public/concat/',
          flow: {
            html: {
              steps: {
                js: ['concat'],
                css: ['concat']
              },
              post: {}
            }
          }
        }
    });

    grunt.loadNpmTasks('grunt-usemin');
};
