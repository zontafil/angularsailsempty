// Backend mocking with fake data

(function(){
    angular
        .module('uauaoApp')
        .run(mockBackend);

    function mockBackend($httpBackend,testData,config){
        
        // DEFAULT
            $httpBackend.whenGET(/.*/).passThrough();
            $httpBackend.whenPOST(/.*/).passThrough();
            $httpBackend.whenPUT(/.*/).passThrough();
            $httpBackend.whenDELETE(/.*/).passThrough();

    }

})()