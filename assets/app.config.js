(function(){
    var config = {
        logging:{
          http: true
        },
        API:{
          baseUrl: '/apiv1/',
          idAttribute: 'id',
        },
        lang:{
          langs: ['it','en','de','fr']
        },
        url:{
          prefix: '/#!'
        }
    }

    angular
        .module('uauaoApp')
        .constant('config',config)
        .config(['$locationProvider', function($location) {
          $location.hashPrefix('!');
        }]);
})()
