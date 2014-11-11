(function(){
  angular
    .module('uauaoApp')
    .config(function ($routeProvider) {
      $routeProvider
        .when('/', {
          templateUrl: 'pages/home.html',
          controller: 'Home',
        })
    });  
})()
