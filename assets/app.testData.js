(function(){

    var chiSiamo = {
        it: [{
            id: 1,
            text: "Il Caseificio San Rocco Soc. Cooperativa Agricola di Tezze sul Brenta in provincia di Vicenza, costituito nel 1966, ha iniziato la sua attività di trasformazione del latte vaccino in formaggi alla fine degli anni 60 lavorando circa 40 quintali di latte al giorno.Nell'arco dei successivi 40 anni la Cooperativa ha raggiunto una quantità di latte lavorato pari a circa 400 quintali al giorno.La cura scrupolosa dei soci nel curare l'alimentazione degli animali aggiunta all'esperienza del casaro, che da 40 anni lavora nello stabilimento, sono state la chiave del successo per ottenere formaggi di buona qualità.Attraverso l'adozione di regole rigide e costanti controlli, abbiamo potuto dare nel tempo una marcia in più ai nostri formaggi, tanto da ottenere notevoli soddisfazioni commerciali e preziosi riconoscimenti da parte del settore Lattiero Caseario Nazionale.La certificazione di qualità (ISO 9001:2000) ottenuta nel 2005, è stata un'ulteriore motivo di miglioramento dei nostri sistemi qualità, e attenzione verso i nostri clienti.Il Caseificio San Rocco, come ulteriore attenzione verso la sicurezza dei suoi prodotti, ha inoltre ottenuto nell'anno 2006 il rilascio della Certificazione di Filiera Controllata e Certificata, grazie anche alla collaborazione di un ristretto numero di allevamenti pure certificati ISO 9001:2000, che si sono sottoposti ad ancor più severi controlli sanitari, permettendoci ad oggi di proporre al mercato una serie di formaggi a Filiera Certificata.",
        }],
        en: [{
            id: 2,
            text: "The Dairy San Rocco Soc. Agricultural Cooperative Tezze sul Brenta in the province of Vicenza, formed in 1966, started its activities in the processing of cow's milk cheeses in the late '60s working on about 40 pounds of milk per giorno.Nell'arco the next 40 years, the cooperative has reached a quantity of milk processed approximately 400 tons to giorno.La scrupulous care of members in caring for the animal feed added to the experience of the dairyman, who for 40 years worked at the plant have been the key to success for good cheese qualità.Attraverso the adoption of strict rules and constant controls, we were able to give time an edge over our cheese, so as to achieve significant commercial rewards and valuable awards from the dairy Processors Nazionale.La quality certification (ISO 9001: 2000) obtained in 2005, was a further reason for the improvement of our quality systems and attention to our clienti.Il Dairy San Rocco, as further attention to the safety of its products he also received in 2006 the release of the certified Supply Chain Controlled and certified, with the collaboration of a small number of farms also certified to ISO 9001: 2000, which are subject to more stringent health checks, allowing us to today's bring to market a range of cheeses Certified Supply Chain.",
        }]
    };

    var carousel = [
        {
            id: 1,
            image: '/content/images/carouselHome/milk.png'
        },
        {
            id: 2,
            image: '/content/images/carouselHome/milk.png'
        },
        {
            id: 3,
            image: '/content/images/carouselHome/milk.png'
        },
        {
            id: 4,
            image: '/content/images/carouselHome/milk.png'
        },
    ];

    var prodotti = [
            {
                id: 1,
                smallImagePath: '/content/images/prodotti/asiago-dop.jpeg',
                imagePath: '/content/images/prodotto/rigatello_pepato.png',
                name: 'Rigatello Pepato',
                pdf: '/content/pdf/test.pdf',
                disponibilita: 190,
                description:{
                    it: "<p>Il nostro RIGATELLO prodotto con latte intero pastorizzato, appartiene ai particolari formaggi di tradizione casearia.</p><p>Il\ suo aspetto esterno propone i ricordi del formaggio di una volta sia nella forma che nel colore della crosta esterna.</p><p>Il\ RIGATELLO viene prodotto con grande esperienza casearia per portare sulla tavola un formaggio al di sopra delle aspettative del palato con un gusto tutto da scoprire. L'attenta stagionatura completa un formaggio che trova spazio al centro della tipica cucina tradizionale. Varianti del prodotto possono essere l'aggiunta di spezie quali il pepe nero speziato e peperoncino dolce.</p><p>La\ forma del prodotto in questi casi è cilindrica.</p>",
                    en: "<p> Our Rigatello produced with pasteurized whole milk, cheese belongs to the details of dairy tradition. </p> <p> Its external appearance suggests memories of the cheese once it is in the shape and color of the outer crust. </p> <p> Rigatello cheese is produced with great experience to bring to the table a cheese above the expectations of the palate with a taste to discover. The careful seasoning complete a cheese that is on at the center of the typical traditional cuisine. Product variants can be the addition of spices such as black pepper spicy and sweet chili. </p> <p> The shape of the product in these cases is cylindrical.</p>"
                }
            },
            {
                id: 2,
                smallImagePath: '/content/images/prodotti/asiago-dop.jpeg',
                name: "San Rocco",
                disponibilita: 170,
            },
            {
                id: 3,
                smallImagePath: '/content/images/prodotti/asiago-dop.jpeg',
                name: 'Asiago D.O.P.',
                disponibilita: 0,
            },
            {
                id: 4,
                smallImagePath: '/content/images/prodotti/asiago-dop.jpeg',
                name: 'Collina Veneta',
                disponibilita: 87,
            },
    ];

    var prodotto = [prodotti[0]];

    var prenotazioni = [
        {
            id: 1,
            username: 'Crispy Bacon',
            userId: 3,
            prodottoId: 1,
            quantity: 20,
            confirmed: false,
            date: "2014-09-15"
        },
        {
            id: 2,
            username: 'Filippo Zonta',
            userId: 2,
            prodottoId: 1,
            quantity: 93,
            confirmed: false,
            date: "2014-09-20"
        }
    ];

    var prenotazioniAll = angular.copy(prenotazioni);
    prenotazioniAll.push({
        id: 3,
        clientName: 'lol',
        clientId: 3,
        prodottoId: 2,
        quantity: 20,
        confirmed: false,
        date: "2014-09-15"
    })

    var sedi = { it: [
          {
            id: 1,
            type: 'Sede e Punto Vendita',
            logo: '/content/images/logo_home.png',
            icon: '/content/images/markers/marker_a.png',
            location: {
              lat: 45.6912200, 
              lng: 11.7285300,
              name: 'Tezze sul Brenta'
            },
            address:{
                street: 'Via Tre Case, 65',
                cap: '36056',
                city: 'Tezze sul Brenta (VI)'
            },
            openingTimes: '<li><span class="orario-mattino">08.30 - 12.30</span> | 15.30 - 19.00 (invernale)</li><li><span class="orario-mattino"></span> | 16.00 - 19.30 (invernale)</li><li>dal lunedì al sabato tutti i giorni agosto compreso</li><span class="orari-note">CHIUSO MERCOLEDI POMERIGGIO</span>'
          },
          {
            id: 2,
            type: 'Punto Vendita',
            logo: '/content/images/logo_home.png',
            icon: '/content/images/markers/marker_b.png',
            location: {
                lat: 45.6826100, 
                lng: 11.7735300,
                name: 'Belvedere di Tezze sul Brenta'
            },
            address:{
                street: 'Via Nazionale 49/b',
                cap: '36056',
                city: 'Belvedere di Tezze sul Brenta (VI)'
            },
            openingTimes: '<li><span class="orario-mattino">08.30 - 12.30</span> | 15.30 - 19.00 (invernale)</li><li><span class="orario-mattino"></span> | 16.00 - 19.30 (invernale)</li><li>dal lunedì al sabato tutti i giorni agosto compreso</li><span class="orari-note">CHIUSO MERCOLEDI POMERIGGIO</span>'
          },
          {
            id: 3,
            type: 'Punto Vendita',
            logo: '/content/images/logo_home.png',
            icon: '/content/images/markers/marker_c.png',
            location: {
              lat: 45.6172530, 
              lng: 11.5066340,
              name: 'Belvedere di Tezze sul Brenta'
            },
            address:{
                street: 'Via Monte Grappa, 14',
                cap: '36056',
                city: 'Caldogno (VI)',
            },
            openingTimes: '<li><span class="orario-mattino">08.30 - 12.30</span> | 15.30 - 19.00 (invernale)</li><li><span class="orario-mattino"></span> | 16.00 - 19.30 (invernale)</li><li>dal lunedì al sabato tutti i giorni agosto compreso</li><span class="orari-note">CHIUSO MERCOLEDI POMERIGGIO</span>'
          },
    ]};

    sedi.en = angular.copy(sedi.it);
    sedi.en[0].openingTimes = '<li><span class="orario-mattino">08.30 - 12.30</span> | 15.30 - 19.00 (winter)</li><li><span class="orario-mattino"></span> | 16.00 - 19.30 (summer)</li><li>from monday to saturday every day, included august</li><span class="orari-note">WEDNESDAY AFTERNOON CLOSED</span>';

    var premi = {};
    premi.it = [{
        id: 1,
        name: 'Il Caseificio San Rocco da oltre 40 anni di attività produce una vasta gamma di prodotti freschi e stagionati.L\'ottima qualità del latte fornito dai nostri Soci, e l\'esperienza casearia, ha dato la possibilità di raggiungere traguardi prestigiosi.',
        list:[
            {
                id: 1,
                title: '6 Caseus Veneto',
                description: 'Santa Maria di Sala (VE) - Villa Farsetti',
                cover_photo: '/content/images/premi/grana2.png',
                link: "http://www.youtube.com/watch?v=dQw4w9WgXcQ"
            },
            {
                id: 2,
                title: '6 Caseus Veneto',
                description: 'Santa Maria di Sala (VE) - Villa Farsetti',
                cover_photo: '/content/images/premi/grana2.png',
                link: "http://www.youtube.com/watch?v=dQw4w9WgXcQ"
            },
            {
                id: 3,
                title: '6 Caseus Veneto',
                description: 'Santa Maria di Sala (VE) - Villa Farsetti',
                cover_photo: '/content/images/premi/grana2.png',
                link: "http://www.youtube.com/watch?v=dQw4w9WgXcQ"
            },
            {
                id: 4,
                title: '6 Caseus Veneto',
                description: 'Santa Maria di Sala (VE) - Villa Farsetti',
                cover_photo: '/content/images/premi/grana2.png',
                link: "http://www.youtube.com/watch?v=dQw4w9WgXcQ"
            },
        ]
    }];
    premi.en = angular.copy(premi.it);
    premi.en[0].name = 'The Dairy San Rocco for over 40 years in business produces a wide range of fresh and seasoned. The excellent quality of the milk supplied by our Members, and the dairy industry experience, has made it possible to achieve prestigious goals.';


    var news = {};
    news.it = [
        {
            id: 1,
            text: "IL CASEIFICIO SAN ROCCO PARTECIPA ALLA 498esima FIERA DI SAN VALENTINO A POZZOLEONE (VI) DA SABATO 8 A DOMENICA 16 FEBBRAIO! Saremo presenti nella mostra al coperto con uno stand dove potrete assaggiare eed acquistare i nostri fantastici prodotti! Vi aspettiamo numerosi!!!",
            image: "/content/images/news/SanValentinoChiesa.jpg",
            date: '06-02-2014',
            link: 'http://www.youtube.com/watch?v=dQw4w9WgXcQ'
        },
        {
            id: 2,
            text: "IL CASEIFICIO SAN ROCCO PARTECIPA ALLA 498esima FIERA DI SAN VALENTINO A POZZOLEONE (VI) DA SABATO 8 A DOMENICA 16 FEBBRAIO! Saremo presenti nella mostra al coperto con uno stand dove potrete assaggiare eed acquistare i nostri fantastici prodotti! Vi aspettiamo numerosi!!!",
            image: "/content/images/news/spaccio_cantiere.png",
            date: '30-01-2014',
            link: 'http://www.youtube.com/watch?v=dQw4w9WgXcQ'
        }
    ];
    news.en = angular.copy(news.it);
    news.en[0].text = "THE DAIRY SAN ROCCO 498esima JOIN THE FAIR VALENTINE'S DAY IN POZZOLEONE (VI) FROM SATURDAY 8a Sunday, February 16th! We will participate in the exhibition covered with a stand where you can sample eed to buy our great products! We wait !!!";
    news.en[1].text = "THE DAIRY SAN ROCCO 498esima JOIN THE FAIR VALENTINE'S DAY IN POZZOLEONE (VI) FROM SATURDAY 8a Sunday, February 16th! We will participate in the exhibition covered with a stand where you can sample eed to buy our great products! We wait !!!";


    var video = {};
    video.it = [
        {
            id: 1,
            description: "IL CASEIFICIO SAN ROCCO PARTECIPA ALLA 498esima FIERA DI SAN VALENTINO A POZZOLEONE (VI) DA SABATO 8 A DOMENICA 16 FEBBRAIO! Saremo presenti nella mostra al coperto con uno stand dove potrete assaggiare eed acquistare i nostri fantastici prodotti! Vi aspettiamo numerosi!!!",
            title: 'Test Video',
            image: "/content/images/news/SanValentinoChiesa.jpg",
            date: '06-02-2014',
            link: 'http://www.youtube.com/watch?v=dQw4w9WgXcQ'
        },
        {
            id: 2,
            text: "IL CASEIFICIO SAN ROCCO PARTECIPA ALLA 498esima FIERA DI SAN VALENTINO A POZZOLEONE (VI) DA SABATO 8 A DOMENICA 16 FEBBRAIO! Saremo presenti nella mostra al coperto con uno stand dove potrete assaggiare eed acquistare i nostri fantastici prodotti! Vi aspettiamo numerosi!!!",
            image: "/content/images/news/spaccio_cantiere.png",
            date: '30-01-2014',
            link: 'http://www.youtube.com/watch?v=dQw4w9WgXcQ'
        }
    ];

    video.en = angular.copy(video.it);
    video.en[0].text = "THE DAIRY SAN ROCCO 498esima JOIN THE FAIR VALENTINE'S DAY IN POZZOLEONE (VI) FROM SATURDAY 8a Sunday, February 16th! We will participate in the exhibition covered with a stand where you can sample eed to buy our great products! We wait !!!";
    video.en[1].text = "THE DAIRY SAN ROCCO 498esima JOIN THE FAIR VALENTINE'S DAY IN POZZOLEONE (VI) FROM SATURDAY 8a Sunday, February 16th! We will participate in the exhibition covered with a stand where you can sample eed to buy our great products! We wait !!!";

    var users = [
        {
            id: 1,
            name: 'caseificioSanRocco',
            role: 'caseificio',
            email: 'caseificiosanrocco@gmail.com'
        },
        {
            id: 2,
            name: 'crispy',
            role: 'distributore',
            email: 'crispybacon@gmail.com'
        },
        {
            id: 3,
            name: 'filippo',
            role: 'distributore',
            email: 'filippo@gmail.com'
        },
    ]

    var puntiVendita = [
        {
            id: 1,
            name: "Crispy Bacon",
            address: 'Corso Mazzini 23, Marostica (VI)',
            lat: "45.7457980",
            lang: "11.6544220"
        }
    ]

    var testData = {
        chiSiamo: chiSiamo,
        carousel: carousel,
        prodotti: prodotti,
        prodotto: prodotto,
        sedi: sedi,
        premi: premi,
        news: news,
        video: video,
        prenotazioni: prenotazioni,
        prenotazioniAll: prenotazioniAll,
        users: users,
        puntiVendita: puntiVendita,
    }

    angular
        .module('caseificioSanRoccoApp')
        .constant('testData',testData);
})()

