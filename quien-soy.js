const ARTISTS = [
    {
        name: 'SHAKIRA',
        image: 'images/quien-soy/shakira.jpg',
        clues: [
            'Nací en Barranquilla.',
            'Mi carrera internacional explotó a comienzos de los años 2000.',
            'Durante años viví en España.',
            'Canté en el show de medio tiempo del Super Bowl junto a Jennifer Lopez.',
            'Entre mis éxitos están “Hips Don’t Lie”, “Waka Waka” y “La Tortura”.'
        ]
    },
    {
        name: 'CHAYANNE',
        image: 'images/quien-soy/chayanne.jpg',
        clues: [
            'Nací en Puerto Rico.',
            'Comencé mi carrera siendo muy joven.',
            'Además de cantar, trabajé como actor.',
            'Tengo una canción llamada “Dejaría todo”.',
            'Uno de mis mayores éxitos es “Torero”.'
        ]
    },

    {
        name: 'BAD BUNNY',
        image: 'images/quien-soy/bad-bunny.jpg',
        clues: [
            'Nací en Puerto Rico.',
            'Antes de ser famoso trabajé en un supermercado.',
            'Soy una de las figuras más importantes de la música urbana latina.',
            'He colaborado con artistas como J Balvin y Drake.',
            'Mi nombre artístico está relacionado con un conejo.'
        ]
    },

    {
        name: 'LUIS MIGUEL',
        image: 'images/quien-soy/luis-miguel.jpg',
        clues: [
            'Nací en Puerto Rico.',
            'Comencé mi carrera siendo niño.',
            'Grabé varios discos de boleros.',
            'Soy una de las voces más famosas de México.',
            'Me conocen como “El Sol de México”.'
        ]
    },

    {
        name: 'GUSTAVO CERATI',
        image: 'images/quien-soy/gustavo-cerati.jpg',
        clues: [
            'Nací en Buenos Aires.',
            'Fui cantante, guitarrista y compositor.',
            'Después de mi grupo principal tuve una exitosa carrera solista.',
            'Formé una banda junto a Zeta Bosio y Charly Alberti.',
            'Fui el líder de Soda Stereo.'
        ]
    },

    {
        name: 'FREDDIE MERCURY',
        image: 'images/quien-soy/freddie-mercury.jpg',
        clues: [
            'Nací en Zanzíbar.',
            'Mi verdadero nombre era Farrokh.',
            'Fui famoso por mi enorme presencia escénica.',
            'Canté canciones como “We Are the Champions”.',
            'Fui el cantante principal de Queen.'
        ]
    },

    {
        name: 'KAROL G',
        image: 'images/quien-soy/karol-g.jpg',
        clues: [
            'Nací en Medellín.',
            'Participé en un concurso musical cuando era joven.',
            'Soy una de las artistas femeninas más importantes del género urbano.',
            'Uno de mis discos se llama “Mañana Será Bonito”.',
            'Entre mis éxitos están “TQG” y “Provenza”.'
        ]
    },

    {
        name: 'DADDY YANKEE',
        image: 'images/quien-soy/daddy-yankee.jpg',
        clues: [
            'Nací en Puerto Rico.',
            'Antes de dedicarme a la música soñaba con jugar béisbol.',
            'Soy considerado uno de los pioneros del reggaetón.',
            'Tuve un enorme éxito mundial junto a Luis Fonsi.',
            'Una de mis canciones más famosas es “Gasolina”.'
        ]
    },

    {
        name: 'MILEY CYRUS',
        image: 'images/quien-soy/miley-cyrus.jpg',
        clues: [
            'Nací en Tennessee.',
            'Provengo de una familia vinculada a la música.',
            'Comencé mi carrera siendo muy joven en televisión.',
            'Interpreté a Hannah Montana.',
            'Uno de mis grandes éxitos es “Flowers”.'
        ]
    },

    {
        name: 'MICHAEL JACKSON',
        image: 'images/quien-soy/michael-jackson.jpg',
        clues: [
            'Comencé a cantar profesionalmente siendo niño.',
            'Formé parte de un grupo junto a mis hermanos.',
            'Uno de mis discos es de los más vendidos de la historia.',
            'Popularicé el moonwalk.',
            'Soy conocido como el Rey del Pop.'
        ]
    },

    {
        name: 'TAYLOR SWIFT',
        image: 'images/quien-soy/taylor-swift.jpg',
        clues: [
            'Nací en Pensilvania.',
            'Comencé mi carrera vinculada principalmente a la música country.',
            'He regrabado varios de mis primeros discos.',
            'Realicé una gigantesca gira llamada The Eras Tour.',
            'Entre mis canciones están “Shake It Off” y “Blank Space”.'
        ]
    },

    {
        name: 'BRUNO MARS',
        image: 'images/quien-soy/bruno-mars.jpg',
        clues: [
            'Nací en Hawái.',
            'Desde pequeño imitaba a Elvis Presley.',
            'Soy cantante, compositor y multiinstrumentista.',
            'Formé Silk Sonic junto a Anderson .Paak.',
            'Entre mis éxitos están “Just the Way You Are” y “Uptown Funk”.'
        ]
    },

    {
        name: 'LADY GAGA',
        image: 'images/quien-soy/lady-gaga.jpg',
        clues: [
            'Nací en Nueva York.',
            'Mi verdadero nombre es Stefani.',
            'Además de cantante, he trabajado como actriz.',
            'Protagonicé la película “A Star Is Born”.',
            'Entre mis éxitos están “Poker Face” y “Bad Romance”.'
        ]
    },

    {
        name: 'ED SHEERAN',
        image: 'images/quien-soy/ed-sheeran.jpg',
        clues: [
            'Nací en Inglaterra.',
            'Suelo presentarme acompañado de una guitarra.',
            'Mis discos han utilizado símbolos matemáticos como títulos.',
            'Compuse canciones para otros artistas famosos.',
            'Uno de mis mayores éxitos es “Shape of You”.'
        ]
    },

    {
        name: 'DUA LIPA',
        image: 'images/quien-soy/dua-lipa.jpg',
        clues: [
            'Nací en Londres.',
            'Mi familia tiene raíces albanokosovares.',
            'Antes de alcanzar la fama publiqué versiones de canciones en internet.',
            'Uno de mis álbumes más exitosos se llama “Future Nostalgia”.',
            'Entre mis canciones están “Levitating” y “New Rules”.'
        ]
    },

    {
        name: 'JUSTIN BIEBER',
        image: 'images/quien-soy/justin-bieber.jpg',
        clues: [
            'Nací en Canadá.',
            'Mis videos en internet ayudaron a que me descubrieran.',
            'Alcancé fama mundial siendo adolescente.',
            'Grabé el éxito “Despacito” junto a Luis Fonsi y Daddy Yankee.',
            'Una de mis primeras canciones más famosas fue “Baby”.'
        ]
    },

    {
        name: 'RIHANNA',
        image: 'images/quien-soy/rihanna.jpg',
        clues: [
            'Nací en Barbados.',
            'Alcancé fama internacional siendo muy joven.',
            'También desarrollé importantes negocios fuera de la música.',
            'Actué en el show de medio tiempo del Super Bowl.',
            'Entre mis éxitos están “Umbrella” y “Diamonds”.'
        ]
    },

    {
        name: 'BEYONCÉ',
        image: 'images/quien-soy/beyonce.jpg',
        clues: [
            'Nací en Houston.',
            'Antes de mi carrera solista formé parte de un grupo femenino.',
            'Estoy casada con un famoso rapero.',
            'Formé parte de Destiny’s Child.',
            'Entre mis éxitos está “Single Ladies”.'
        ]
    },

    {
        name: 'ADELE',
        image: 'images/quien-soy/adele.jpg',
        clues: [
            'Nací en Londres.',
            'Mis álbumes suelen llevar números relacionados con mi edad.',
            'Soy conocida por interpretar grandes baladas.',
            'Grabé una canción para una película de James Bond.',
            'Entre mis éxitos están “Hello” y “Someone Like You”.'
        ]
    },

    {
        name: 'ELTON JOHN',
        image: 'images/quien-soy/elton-john.jpg',
        clues: [
            'Nací en Inglaterra.',
            'Soy conocido por tocar el piano.',
            'He utilizado vestuarios y anteojos muy llamativos.',
            'Interpreté una famosa canción relacionada con la película El Rey León.',
            'Entre mis clásicos está “Rocket Man”.'
        ]
    },

    {
        name: 'MADONNA',
        image: 'images/quien-soy/madonna.jpg',
        clues: [
            'Nací en Michigan.',
            'Mi carrera explotó durante la década de 1980.',
            'Además de cantante, trabajé como actriz.',
            'Una de mis canciones comparte nombre con una isla española.',
            'Soy conocida como la Reina del Pop.'
        ]
    },

    {
        name: 'EMINEM',
        image: 'images/quien-soy/eminem.jpg',
        clues: [
            'Nací en Missouri.',
            'Desarrollé gran parte de mi carrera en Detroit.',
            'También soy conocido como Slim Shady.',
            'Protagonicé una película inspirada parcialmente en mi historia.',
            'Uno de mis mayores éxitos es “Lose Yourself”.'
        ]
    },

    {
        name: 'THE WEEKND',
        image: 'images/quien-soy/the-weeknd.jpg',
        clues: [
            'Nací en Canadá.',
            'Mi nombre real es Abel.',
            'Al principio publiqué música de forma anónima en internet.',
            'Actué en el show de medio tiempo del Super Bowl.',
            'Uno de mis mayores éxitos es “Blinding Lights”.'
        ]
    },

    {
        name: 'ARIANA GRANDE',
        image: 'images/quien-soy/ariana-grande.jpg',
        clues: [
            'Nací en Florida.',
            'Antes de ser una estrella del pop trabajé como actriz juvenil.',
            'Participé en la serie “Victorious”.',
            'Soy conocida por mi amplio registro vocal.',
            'Entre mis canciones está “Thank U, Next”.'
        ]
    },

    {
        name: 'J BALVIN',
        image: 'images/quien-soy/j-balvin.jpg',
        clues: [
            'Nací en Medellín.',
            'Soy una de las figuras internacionales del reggaetón.',
            'He colaborado con numerosos artistas internacionales.',
            'Grabé “Mi Gente” junto a Willy William.',
            'También soy conocido como el Niño de Medellín.'
        ]
    },

    {
        name: 'MALUMA',
        image: 'images/quien-soy/maluma.jpg',
        clues: [
            'Nací en Medellín.',
            'Antes de dedicarme completamente a la música jugué al fútbol.',
            'Mi nombre artístico combina nombres de integrantes de mi familia.',
            'He colaborado con Madonna y Shakira.',
            'Entre mis éxitos está “Felices los 4”.'
        ]
    },

    {
        name: 'LUIS FONSI',
        image: 'images/quien-soy/luis-fonsi.jpg',
        clues: [
            'Nací en Puerto Rico.',
            'Comencé mi carrera principalmente como cantante de baladas.',
            'He participado como jurado en programas de televisión.',
            'Grabé un enorme éxito junto a Daddy Yankee.',
            'Ese éxito mundial se llama “Despacito”.'
        ]
    },

    {
        name: 'RICKY MARTIN',
        image: 'images/quien-soy/ricky-martin.jpg',
        clues: [
            'Nací en Puerto Rico.',
            'Comencé mi carrera siendo integrante de un grupo juvenil.',
            'Formé parte de Menudo.',
            'Mi carrera internacional explotó a finales de los años 90.',
            'Uno de mis mayores éxitos es “Livin’ la Vida Loca”.'
        ]
    },

    {
        name: 'ENRIQUE IGLESIAS',
        image: 'images/quien-soy/enrique-iglesias.jpg',
        clues: [
            'Nací en Madrid.',
            'Mi padre también es un cantante mundialmente famoso.',
            'He grabado canciones tanto en español como en inglés.',
            'Tuve un enorme éxito junto a Gente de Zona y Descemer Bueno.',
            'Entre mis canciones está “Bailando”.'
        ]
    },

    {
        name: 'ALEJANDRO SANZ',
        image: 'images/quien-soy/alejandro-sanz.jpg',
        clues: [
            'Nací en Madrid.',
            'Soy cantante, compositor y músico.',
            'He colaborado con Shakira.',
            'Uno de mis discos más famosos es “Más”.',
            'Entre mis mayores éxitos está “Corazón Partío”.'
        ]
    },

    {
        name: 'JUANES',
        image: 'images/quien-soy/juanes.jpg',
        clues: [
            'Nací en Colombia.',
            'Antes de mi carrera solista formé parte de una banda de rock.',
            'Toco la guitarra.',
            'Uno de mis discos se llama “Mi Sangre”.',
            'Entre mis mayores éxitos está “La Camisa Negra”.'
        ]
    },

    {
        name: 'CARLOS VIVES',
        image: 'images/quien-soy/carlos-vives.jpg',
        clues: [
            'Nací en Santa Marta, Colombia.',
            'Además de cantante también trabajé como actor.',
            'Mi música mezcla pop y sonidos tradicionales colombianos.',
            'Grabé una canción muy exitosa junto a Shakira.',
            'Esa canción se llama “La Bicicleta”.'
        ]
    },

    {
        name: 'MARCO ANTONIO SOLÍS',
        image: 'images/quien-soy/marco-antonio-solis.jpg',
        clues: [
            'Nací en México.',
            'Fui fundador de una famosa agrupación.',
            'Formé parte de Los Bukis.',
            'Soy conocido por mis canciones románticas.',
            'Entre mis éxitos está “Si No Te Hubieras Ido”.'
        ]
    },

    {
        name: 'RICARDO ARJONA',
        image: 'images/quien-soy/ricardo-arjona.jpg',
        clues: [
            'Nací en Guatemala.',
            'Antes de alcanzar la fama trabajé como maestro.',
            'Mis canciones suelen contar historias.',
            'Grabé un famoso dúo con Gaby Moreno.',
            'Entre mis éxitos están “Historia de Taxi” y “Señora de las Cuatro Décadas”.'
        ]
    },

    {
        name: 'GLORIA ESTEFAN',
        image: 'images/quien-soy/gloria-estefan.jpg',
        clues: [
            'Nací en Cuba.',
            'Desarrollé gran parte de mi carrera en Estados Unidos.',
            'Fui cantante de Miami Sound Machine.',
            'Soy una de las artistas latinas más exitosas internacionalmente.',
            'Entre mis canciones está “Conga”.'
        ]
    },

    {
        name: 'CELIA CRUZ',
        image: 'images/quien-soy/celia-cruz.jpg',
        clues: [
            'Nací en La Habana.',
            'Fui una de las grandes figuras de la salsa.',
            'Formé parte de la Sonora Matancera.',
            'Era conocida por una expresión que gritaba frecuentemente.',
            'Esa expresión era “¡Azúcar!”.'
        ]
    },

    {
        name: 'SELENA QUINTANILLA',
        image: 'images/quien-soy/selena.jpg',
        clues: [
            'Nací en Texas.',
            'Comencé a cantar junto a mi familia.',
            'Me convertí en una enorme figura de la música tejana.',
            'Mi vida terminó trágicamente cuando tenía 23 años.',
            'Entre mis canciones está “Como la Flor”.'
        ]
    },

    {
        name: 'BON JOVI',
        image: 'images/quien-soy/bon-jovi.jpg',
        clues: [
            'Nací en Nueva Jersey.',
            'Soy cantante y también actor.',
            'Lidero una banda que lleva mi apellido artístico.',
            'Uno de nuestros grandes éxitos habla de Tommy y Gina.',
            'Canto “Livin’ on a Prayer”.'
        ]
    },

    {
        name: 'AXL ROSE',
        image: 'images/quien-soy/axl-rose.jpg',
        clues: [
            'Nací en Indiana.',
            'Soy conocido por mi particular voz y presencia escénica.',
            'Mi banda alcanzó enorme popularidad a finales de los años 80.',
            'Compartí banda con el guitarrista Slash.',
            'Soy el cantante de Guns N’ Roses.'
        ]
    },

    {
        name: 'MICK JAGGER',
        image: 'images/quien-soy/mick-jagger.jpg',
        clues: [
            'Nací en Inglaterra.',
            'Llevo más de seis décadas sobre los escenarios.',
            'Soy famoso por mi particular forma de bailar.',
            'Mi banda utiliza como símbolo una boca con una lengua.',
            'Soy el cantante de The Rolling Stones.'
        ]
    },

    {
        name: 'PAUL MCCARTNEY',
        image: 'images/quien-soy/paul-mccartney.jpg',
        clues: [
            'Nací en Liverpool.',
            'Toco varios instrumentos.',
            'Después de mi banda más famosa formé Wings.',
            'Compartí grupo con John Lennon, George Harrison y Ringo Starr.',
            'Fui integrante de The Beatles.'
        ]
    },

    {
        name: 'STING',
        image: 'images/quien-soy/sting.jpg',
        clues: [
            'Nací en Inglaterra.',
            'Antes de mi carrera solista lideré un famoso trío.',
            'Soy cantante y bajista.',
            'Mi banda grabó “Every Breath You Take”.',
            'Fui el cantante de The Police.'
        ]
    },

    {
        name: 'PHIL COLLINS',
        image: 'images/quien-soy/phil-collins.jpg',
        clues: [
            'Nací en Londres.',
            'Soy cantante y baterista.',
            'Tuve éxito tanto en una banda como en solitario.',
            'Fui integrante de Genesis.',
            'Entre mis canciones está “Another Day in Paradise”.'
        ]
    },

    {
        name: 'ROBBIE WILLIAMS',
        image: 'images/quien-soy/robbie-williams.jpg',
        clues: [
            'Nací en Inglaterra.',
            'Comencé mi fama formando parte de una boy band.',
            'Fui integrante de Take That.',
            'Luego desarrollé una exitosa carrera solista.',
            'Uno de mis mayores éxitos es “Angels”.'
        ]
    },

    {
        name: 'CHRISTINA AGUILERA',
        image: 'images/quien-soy/christina-aguilera.jpg',
        clues: [
            'Nací en Nueva York.',
            'Comencé mi carrera en televisión siendo muy joven.',
            'Compartí una etapa televisiva con Britney Spears y Justin Timberlake.',
            'Grabé una famosa versión de “Lady Marmalade”.',
            'Entre mis éxitos está “Beautiful”.'
        ]
    },

    {
        name: 'BRITNEY SPEARS',
        image: 'images/quien-soy/britney-spears.jpg',
        clues: [
            'Nací en Mississippi.',
            'Comencé mi carrera siendo niña en televisión.',
            'Me convertí en una de las mayores estrellas pop de finales de los 90.',
            'Uno de mis videoclips más famosos transcurre en una escuela.',
            'Mi gran éxito debut fue “...Baby One More Time”.'
        ]
    },

    {
        name: 'JENNIFER LOPEZ',
        image: 'images/quien-soy/jennifer-lopez.jpg',
        clues: [
            'Nací en Nueva York y tengo raíces puertorriqueñas.',
            'Comencé profesionalmente como bailarina.',
            'También desarrollé una importante carrera como actriz.',
            'Compartí el show de medio tiempo del Super Bowl con Shakira.',
            'También soy conocida como J.Lo.'
        ]
    },

    {
        name: 'PITBULL',
        image: 'images/quien-soy/pitbull.jpg',
        clues: [
            'Nací en Miami.',
            'Tengo raíces cubanas.',
            'He colaborado con numerosos artistas internacionales.',
            'Suelo utilizar las expresiones “Dale” y “Mr. Worldwide”.',
            'Uno de mis nombres artísticos es Mr. 305.'
        ]
    },

    {
        name: 'DAVID BISBAL',
        image: 'images/quien-soy/david-bisbal.jpg',
        clues: [
            'Nací en Almería, España.',
            'Salté a la fama gracias a un concurso de televisión.',
            'Participé en la primera edición de Operación Triunfo.',
            'Soy conocido también por mis característicos rizos de los primeros años.',
            'Entre mis éxitos está “Ave María”.'
        ]
    },

    {
        name: 'TINI',
        image: 'images/quien-soy/tini.jpg',
        clues: [
            'Nací en Buenos Aires.',
            'Comencé mi carrera artística siendo muy joven.',
            'Alcancé fama internacional protagonizando una serie de Disney.',
            'Interpreté al personaje principal de “Violetta”.',
            'Mi nombre es Martina Stoessel.'
        ]
    },
    
    {
        name: 'QUEEN',
        image: 'images/quien-soy/queen.jpg',
        clues: [
            'La banda se formó en Londres a comienzos de los años 70.',
            'Nuestro guitarrista construyó junto a su padre su famosa guitarra Red Special.',
            'Participamos en una de las actuaciones más recordadas de Live Aid en 1985.',
            'Nuestro cantante fue Freddie Mercury.',
            'Entre nuestros éxitos están “Bohemian Rhapsody” y “We Will Rock You”.'
        ]
    },

    {
        name: 'THE BEATLES',
        image: 'images/quien-soy/the-beatles.jpg',
        clues: [
            'Nos formamos en Liverpool.',
            'Fuimos protagonistas de un fenómeno conocido como Beatlemanía.',
            'Nuestro productor más famoso fue George Martin.',
            'La formación más conocida fue John, Paul, George y Ringo.',
            'Grabamos canciones como “Hey Jude” y “Let It Be”.'
        ]
    },

    {
        name: 'THE ROLLING STONES',
        image: 'images/quien-soy/the-rolling-stones.jpg',
        clues: [
            'Nos formamos en Londres en 1962.',
            'Nuestro nombre proviene de una canción de Muddy Waters.',
            'Nuestro famoso logotipo representa unos labios y una lengua.',
            'Mick Jagger y Keith Richards son dos de nuestros integrantes históricos.',
            'Grabamos “(I Can’t Get No) Satisfaction”.'
        ]
    },

    {
        name: 'GUNS N’ ROSES',
        image: 'images/quien-soy/guns-n-roses.jpg',
        clues: [
            'Nos formamos en Los Ángeles durante los años 80.',
            'Nuestro álbum debut se convirtió en uno de los debuts más vendidos de la historia.',
            'Nuestro guitarrista más famoso utiliza el nombre artístico Slash.',
            'Axl Rose es nuestro cantante.',
            'Grabamos “Sweet Child O’ Mine” y “November Rain”.'
        ]
    },

    {
        name: 'AC/DC',
        image: 'images/quien-soy/ac-dc.jpg',
        clues: [
            'Nos formamos en Australia en 1973.',
            'Dos hermanos de apellido Young fueron fundamentales en nuestra historia.',
            'Uno de nuestros cantantes históricos fue Bon Scott.',
            'Nuestro guitarrista Angus Young suele vestir uniforme escolar.',
            'Grabamos “Highway to Hell” y “Back in Black”.'
        ]
    },

    {
        name: 'METALLICA',
        image: 'images/quien-soy/metallica.jpg',
        clues: [
            'Nos formamos en California a comienzos de los años 80.',
            'Somos considerados parte de los Big Four del thrash metal.',
            'Nuestro baterista es Lars Ulrich.',
            'James Hetfield es nuestro cantante y guitarrista.',
            'Grabamos “Enter Sandman” y “Nothing Else Matters”.'
        ]
    },

    {
        name: 'NIRVANA',
        image: 'images/quien-soy/nirvana.jpg',
        clues: [
            'Nos formamos en el estado de Washington.',
            'Fuimos fundamentales para popularizar el grunge.',
            'Uno de nuestros discos se llama “Nevermind”.',
            'Nuestro cantante fue Kurt Cobain.',
            'Grabamos “Smells Like Teen Spirit”.'
        ]
    },

    {
        name: 'RED HOT CHILI PEPPERS',
        image: 'images/quien-soy/red-hot-chili-peppers.jpg',
        clues: [
            'Nos formamos en Los Ángeles en los años 80.',
            'Nuestra música mezcla rock, funk y otros géneros.',
            'Nuestro bajista es conocido como Flea.',
            'Anthony Kiedis es nuestro cantante.',
            'Grabamos “Californication” y “Under the Bridge”.'
        ]
    },

    {
        name: 'COLDPLAY',
        image: 'images/quien-soy/coldplay.jpg',
        clues: [
            'Nos formamos en Londres durante los años 90.',
            'Nuestro primer álbum se llamó “Parachutes”.',
            'Nuestro cantante toca frecuentemente piano y guitarra.',
            'Chris Martin es nuestro vocalista.',
            'Grabamos “Yellow”, “The Scientist” y “Viva la Vida”.'
        ]
    },

    {
        name: 'U2',
        image: 'images/quien-soy/u2.jpg',
        clues: [
            'Nos formamos en Dublín.',
            'Nuestro guitarrista utiliza el nombre artístico The Edge.',
            'Uno de nuestros discos más famosos es “The Joshua Tree”.',
            'Nuestro cantante es Bono.',
            'Grabamos “With or Without You” y “Beautiful Day”.'
        ]
    },

    {
        name: 'LINKIN PARK',
        image: 'images/quien-soy/linkin-park.jpg',
        clues: [
            'Nos formamos en California.',
            'Nuestro álbum debut fue “Hybrid Theory”.',
            'Nuestra música combinó rock, rap y electrónica.',
            'Chester Bennington fue uno de nuestros vocalistas.',
            'Grabamos “In the End” y “Numb”.'
        ]
    },

    {
        name: 'GREEN DAY',
        image: 'images/quien-soy/green-day.jpg',
        clues: [
            'Nos formamos en California.',
            'Alcanzamos gran popularidad durante los años 90.',
            'Uno de nuestros álbumes se llama “Dookie”.',
            'Nuestro cantante es Billie Joe Armstrong.',
            'Grabamos “Basket Case” y “American Idiot”.'
        ]
    },

    {
        name: 'BON JOVI',
        image: 'images/quien-soy/bon-jovi.jpg',
        clues: [
            'Nos formamos en Nueva Jersey.',
            'Alcanzamos enorme popularidad durante los años 80.',
            'Nuestro cantante también desarrolló una carrera como actor.',
            'La banda lleva el nombre artístico de nuestro cantante.',
            'Grabamos “Livin’ on a Prayer” y “You Give Love a Bad Name”.'
        ]
    },

    {
        name: 'AEROSMITH',
        image: 'images/quien-soy/aerosmith.jpg',
        clues: [
            'Nos formamos en Boston.',
            'Somos una de las bandas de rock estadounidenses más exitosas.',
            'Nuestro guitarrista Joe Perry es uno de los integrantes históricos.',
            'Nuestro cantante es Steven Tyler.',
            'Grabamos “Dream On” y “I Don’t Want to Miss a Thing”.'
        ]
    },

    {
        name: 'KISS',
        image: 'images/quien-soy/kiss.jpg',
        clues: [
            'Nos formamos en Nueva York en los años 70.',
            'Nuestros conciertos son conocidos por sus efectos y pirotecnia.',
            'Gene Simmons es uno de nuestros integrantes históricos.',
            'Somos famosos por presentarnos con maquillaje en el rostro.',
            'Grabamos “I Was Made for Lovin’ You”.'
        ]
    },

    {
        name: 'PINK FLOYD',
        image: 'images/quien-soy/pink-floyd.jpg',
        clues: [
            'Nos formamos en Londres durante los años 60.',
            'Somos conocidos por nuestros álbumes conceptuales.',
            'Uno de nuestros discos tiene un prisma en su portada.',
            'Publicamos “The Dark Side of the Moon” y “The Wall”.',
            'Grabamos “Another Brick in the Wall”.'
        ]
    },

    {
        name: 'LED ZEPPELIN',
        image: 'images/quien-soy/led-zeppelin.jpg',
        clues: [
            'Nos formamos en Inglaterra a finales de los años 60.',
            'Nuestro baterista fue John Bonham.',
            'Jimmy Page fue nuestro guitarrista.',
            'Robert Plant fue nuestro cantante.',
            'Grabamos “Stairway to Heaven”.'
        ]
    },

    {
        name: 'THE POLICE',
        image: 'images/quien-soy/the-police.jpg',
        clues: [
            'Nos formamos en Londres durante los años 70.',
            'Éramos un trío.',
            'Nuestra música mezcló rock, reggae y new wave.',
            'Nuestro cantante y bajista fue Sting.',
            'Grabamos “Every Breath You Take”.'
        ]
    },

    {
        name: 'OASIS',
        image: 'images/quien-soy/oasis.jpg',
        clues: [
            'Nos formamos en Manchester.',
            'Fuimos protagonistas del movimiento britpop.',
            'Dos hermanos protagonizaron gran parte de nuestra historia.',
            'Esos hermanos son Liam y Noel Gallagher.',
            'Grabamos “Wonderwall” y “Don’t Look Back in Anger”.'
        ]
    },

    {
        name: 'BLUR',
        image: 'images/quien-soy/blur.jpg',
        clues: [
            'Somos una banda inglesa formada a finales de los años 80.',
            'Fuimos protagonistas del britpop.',
            'Durante los años 90 existió una famosa rivalidad mediática con Oasis.',
            'Nuestro cantante es Damon Albarn.',
            'Grabamos “Song 2”.'
        ]
    },

    {
        name: 'MAROON 5',
        image: 'images/quien-soy/maroon-5.jpg',
        clues: [
            'Somos una banda estadounidense originaria de California.',
            'Nuestro primer gran álbum fue “Songs About Jane”.',
            'Actuamos en el show de medio tiempo del Super Bowl.',
            'Nuestro cantante es Adam Levine.',
            'Grabamos “This Love”, “Sugar” y “Moves Like Jagger”.'
        ]
    },

    {
        name: 'IMAGINE DRAGONS',
        image: 'images/quien-soy/imagine-dragons.jpg',
        clues: [
            'Somos una banda estadounidense formada en Las Vegas.',
            'Nuestro primer álbum de estudio se llamó “Night Visions”.',
            'Nuestro cantante es Dan Reynolds.',
            'Grabamos una canción llamada “Believer”.',
            'Uno de nuestros mayores éxitos es “Radioactive”.'
        ]
    },

    {
        name: 'ARCTIC MONKEYS',
        image: 'images/quien-soy/arctic-monkeys.jpg',
        clues: [
            'Nos formamos en Sheffield, Inglaterra.',
            'Internet tuvo un papel importante en nuestra popularidad inicial.',
            'Nuestro cantante es Alex Turner.',
            'Uno de nuestros discos se llama “AM”.',
            'Grabamos “Do I Wanna Know?”.'
        ]
    },

    {
        name: 'THE KILLERS',
        image: 'images/quien-soy/the-killers.jpg',
        clues: [
            'Nos formamos en Las Vegas.',
            'Nuestro primer álbum fue “Hot Fuss”.',
            'Nuestro cantante es Brandon Flowers.',
            'Uno de nuestros mayores éxitos cuenta una historia de celos.',
            'Grabamos “Mr. Brightside”.'
        ]
    },

    {
        name: 'FOO FIGHTERS',
        image: 'images/quien-soy/foo-fighters.jpg',
        clues: [
            'Nuestro proyecto comenzó durante los años 90.',
            'Nuestro fundador había pertenecido previamente a otra banda mundialmente famosa.',
            'Ese músico fue baterista de Nirvana.',
            'Nuestro líder es Dave Grohl.',
            'Grabamos “Everlong” y “The Pretender”.'
        ]
    },

    {
        name: 'PEARL JAM',
        image: 'images/quien-soy/pearl-jam.jpg',
        clues: [
            'Nos formamos en Seattle.',
            'Fuimos una de las bandas centrales del movimiento grunge.',
            'Nuestro primer álbum se llamó “Ten”.',
            'Nuestro cantante es Eddie Vedder.',
            'Grabamos “Alive” y “Jeremy”.'
        ]
    },

    {
        name: 'RAMMSTEIN',
        image: 'images/quien-soy/rammstein.jpg',
        clues: [
            'Nos formamos en Alemania.',
            'La mayoría de nuestras canciones están interpretadas en alemán.',
            'Nuestros espectáculos utilizan grandes cantidades de fuego.',
            'Nuestro cantante es Till Lindemann.',
            'Grabamos “Du Hast”.'
        ]
    },

    {
        name: 'SYSTEM OF A DOWN',
        image: 'images/quien-soy/system-of-a-down.jpg',
        clues: [
            'Nos formamos en California.',
            'Nuestros integrantes tienen raíces armenias.',
            'Nuestro cantante es Serj Tankian.',
            'Uno de nuestros discos se llama “Toxicity”.',
            'Grabamos “Chop Suey!”.'
        ]
    },

    {
        name: 'THE OFFSPRING',
        image: 'images/quien-soy/the-offspring.jpg',
        clues: [
            'Nos formamos en California durante los años 80.',
            'Somos una banda vinculada al punk rock.',
            'Nuestro cantante es Dexter Holland.',
            'Uno de nuestros álbumes más exitosos fue “Smash”.',
            'Grabamos “Pretty Fly (for a White Guy)”.'
        ]
    },

    {
        name: 'BLINK-182',
        image: 'images/quien-soy/blink-182.jpg',
        clues: [
            'Nos formamos en California.',
            'Somos conocidos por nuestro pop punk y nuestro humor.',
            'Mark Hoppus y Tom DeLonge son integrantes históricos.',
            'Uno de nuestros discos se llama “Enema of the State”.',
            'Grabamos “All the Small Things”.'
        ]
    },

    {
        name: 'PARAMORE',
        image: 'images/quien-soy/paramore.jpg',
        clues: [
            'Nos formamos en Tennessee.',
            'Alcanzamos popularidad internacional durante los años 2000.',
            'Nuestra cantante es conocida por sus diferentes colores de cabello.',
            'Nuestra vocalista es Hayley Williams.',
            'Grabamos “Misery Business” y “Still Into You”.'
        ]
    },

        {
        name: 'ABBA',
        image: 'images/quien-soy/abba.jpg',
        clues: [
            'Nos formamos en Suecia.',
            'Nuestro nombre está compuesto por las iniciales de nuestros integrantes.',
            'Ganamos Eurovisión en 1974.',
            'Nuestra música inspiró el musical “Mamma Mia!”.',
            'Grabamos “Dancing Queen”.'
        ]
    },

    {
        name: 'BEE GEES',
        image: 'images/quien-soy/bee-gees.jpg',
        clues: [
            'Tres hermanos fueron el núcleo de nuestra formación.',
            'Nuestro apellido familiar era Gibb.',
            'Fuimos figuras fundamentales de la era disco.',
            'Nuestra música está fuertemente asociada a “Saturday Night Fever”.',
            'Grabamos “Stayin’ Alive”.'
        ]
    },

    {
        name: 'BACKSTREET BOYS',
        image: 'images/quien-soy/backstreet-boys.jpg',
        clues: [
            'Nos formamos en Florida durante los años 90.',
            'Somos una de las boy bands más exitosas de la historia.',
            'Nuestra formación más conocida tiene cinco integrantes.',
            'Uno de nuestros álbumes se llama “Millennium”.',
            'Grabamos “I Want It That Way”.'
        ]
    },

    {
        name: 'SPICE GIRLS',
        image: 'images/quien-soy/spice-girls.jpg',
        clues: [
            'Nos formamos en Inglaterra durante los años 90.',
            'Cada integrante fue asociada a un apodo particular.',
            'Popularizamos el lema “Girl Power”.',
            'Una de nuestras integrantes fue conocida como Posh Spice.',
            'Grabamos “Wannabe”.'
        ]
    },

    {
        name: 'ONE DIRECTION',
        image: 'images/quien-soy/one-direction.jpg',
        clues: [
            'Nos formamos en Reino Unido durante un programa de talentos.',
            'Originalmente éramos cinco integrantes.',
            'Entre nuestros miembros estuvieron Harry Styles y Zayn Malik.',
            'Nuestro nombre suele abreviarse como 1D.',
            'Grabamos “What Makes You Beautiful”.'
        ]
    },

    {
        name: 'BLACK EYED PEAS',
        image: 'images/quien-soy/black-eyed-peas.jpg',
        clues: [
            'Somos un grupo estadounidense.',
            'Nuestra música combina pop, hip hop y electrónica.',
            'Fergie formó parte de nuestra etapa más exitosa.',
            'Actuamos en el show de medio tiempo del Super Bowl.',
            'Grabamos “I Gotta Feeling”.'
        ]
    },

    {
        name: 'DAFT PUNK',
        image: 'images/quien-soy/daft-punk.jpg',
        clues: [
            'Fuimos un dúo francés.',
            'Nuestra música estuvo vinculada principalmente a la electrónica.',
            'Durante gran parte de nuestra carrera ocultamos nuestros rostros.',
            'Nos presentábamos utilizando cascos de robots.',
            'Grabamos “Get Lucky” junto a Pharrell Williams.'
        ]
    },

    {
        name: 'SODA STEREO',
        image: 'images/quien-soy/soda-stereo.jpg',
        clues: [
            'Nos formamos en Buenos Aires durante los años 80.',
            'Fuimos fundamentales para la expansión del rock en español por Latinoamérica.',
            'Nuestros integrantes fueron Gustavo, Zeta y Charly.',
            'Nuestro cantante fue Gustavo Cerati.',
            'Grabamos “De Música Ligera”.'
        ]
    },

    {
        name: 'LOS FABULOSOS CADILLACS',
        image: 'images/quien-soy/los-fabulosos-cadillacs.jpg',
        clues: [
            'Nos formamos en Buenos Aires durante los años 80.',
            'Nuestra música mezcla rock, ska y ritmos latinoamericanos.',
            'Vicentico es nuestro cantante.',
            'Uno de nuestros discos se llama “Vasos Vacíos”.',
            'Grabamos “Matador”.'
        ]
    },

    {
        name: 'LOS AUTÉNTICOS DECADENTES',
        image: 'images/quien-soy/los-autenticos-decadentes.jpg',
        clues: [
            'Somos una banda argentina formada en los años 80.',
            'Nuestra música mezcla rock, ska, cumbia y otros ritmos.',
            'Somos conocidos por canciones muy festivas.',
            'Grabamos una canción llamada “La Guitarra”.',
            'Entre nuestros éxitos está “Loco (Tu Forma de Ser)”.'
        ]
    },

    {
        name: 'ENANITOS VERDES',
        image: 'images/quien-soy/enanitos-verdes.jpg',
        clues: [
            'Nos formamos en Mendoza, Argentina.',
            'Nuestro cantante histórico fue Marciano Cantero.',
            'Alcanzamos gran popularidad en toda Latinoamérica.',
            'Grabamos “Por el Resto”.',
            'Uno de nuestros mayores éxitos es “Lamento Boliviano”.'
        ]
    },

    {
        name: 'VILMA PALMA E VAMPIROS',
        image: 'images/quien-soy/vilma-palma-e-vampiros.jpg',
        clues: [
            'Nos formamos en Rosario, Argentina.',
            'Alcanzamos enorme popularidad durante los años 90.',
            'Nuestro cantante es Mario “Pájaro” Gómez.',
            'Grabamos “Auto Rojo”.',
            'Uno de nuestros mayores éxitos es “La Pachanga”.'
        ]
    },

    {
        name: 'BERSUIT VERGARABAT',
        image: 'images/quien-soy/bersuit-vergarabat.jpg',
        clues: [
            'Somos una banda argentina formada a finales de los años 80.',
            'Mezclamos rock con numerosos ritmos latinoamericanos.',
            'Durante años nuestros integrantes utilizaron pijamas en el escenario.',
            'Gustavo Cordera fue nuestro cantante durante nuestra etapa más conocida.',
            'Grabamos “La Bolsa” y “Un Pacto”.'
        ]
    },

    {
        name: 'LOS PIOJOS',
        image: 'images/quien-soy/los-piojos.jpg',
        clues: [
            'Nos formamos en Argentina a finales de los años 80.',
            'Nuestro cantante es Andrés Ciro Martínez.',
            'Uno de nuestros símbolos más reconocibles es un piojo.',
            'Grabamos “El Farolito”.',
            'Entre nuestros clásicos está “Tan Solo”.'
        ]
    },

    {
        name: 'LA RENGA',
        image: 'images/quien-soy/la-renga.jpg',
        clues: [
            'Somos una banda argentina de rock formada a finales de los años 80.',
            'Surgimos en el barrio porteño de Mataderos.',
            'Nuestro cantante es Gustavo “Chizzo” Nápoli.',
            'Grabamos “El Final Es en Donde Partí”.',
            'Uno de nuestros clásicos es “Balada del Diablo y la Muerte”.'
        ]
    },

    {
        name: 'DIVIDIDOS',
        image: 'images/quien-soy/divididos.jpg',
        clues: [
            'Somos una banda argentina formada tras la separación de Sumo.',
            'Somos conocidos como “La Aplanadora del Rock”.',
            'Nuestro cantante y guitarrista es Ricardo Mollo.',
            'Grabamos una versión de “El Arriero”.',
            'Entre nuestras canciones está “Spaghetti del Rock”.'
        ]
    },

    {
        name: 'SUMO',
        image: 'images/quien-soy/sumo.jpg',
        clues: [
            'Fuimos una banda fundamental del rock argentino de los años 80.',
            'Nuestra música mezclaba rock, reggae y post-punk.',
            'Nuestro cantante había nacido en Italia.',
            'Nuestro líder fue Luca Prodan.',
            'Grabamos “La Rubia Tarada”.'
        ]
    },

    {
        name: 'VIRUS',
        image: 'images/quien-soy/virus.jpg',
        clues: [
            'Somos una banda argentina surgida a comienzos de los años 80.',
            'Nuestra propuesta aportó una estética diferente al rock argentino de la época.',
            'Nuestro cantante más recordado fue Federico Moura.',
            'Grabamos “Pronta Entrega”.',
            'Entre nuestros éxitos está “Imágenes Paganas”.'
        ]
    },

    {
        name: 'LOS ABUELOS DE LA NADA',
        image: 'images/quien-soy/los-abuelos-de-la-nada.jpg',
        clues: [
            'Somos una banda argentina con una historia que comenzó en los años 60.',
            'Nuestra formación más famosa tuvo gran éxito durante los años 80.',
            'Andrés Calamaro formó parte de nuestra banda.',
            'Miguel Abuelo fue nuestro líder.',
            'Grabamos “Mil Horas”.'
        ]
    },

    {
        name: 'RATA BLANCA',
        image: 'images/quien-soy/rata-blanca.jpg',
        clues: [
            'Somos una banda argentina de heavy metal.',
            'Nuestro guitarrista y fundador es Walter Giardino.',
            'Alcanzamos enorme popularidad durante los años 90.',
            'Nuestro cantante más reconocido es Adrián Barilari.',
            'Grabamos “Mujer Amante”.'
        ]
    },

    {
        name: 'TAN BIÓNICA',
        image: 'images/quien-soy/tan-bionica.jpg',
        clues: [
            'Somos una banda argentina surgida en Buenos Aires.',
            'Alcanzamos gran popularidad durante la década de 2010.',
            'Nuestro cantante es Chano.',
            'Uno de nuestros discos se llama “Destinología”.',
            'Grabamos “Ciudad Mágica”.'
        ]
    },

    {
        name: 'AIRBAG',
        image: 'images/quien-soy/airbag.jpg',
        clues: [
            'Somos una banda argentina formada por hermanos.',
            'Nuestro apellido es Sardelli.',
            'Comenzamos nuestra carrera siendo muy jóvenes.',
            'Nuestra formación está encabezada por Patricio, Guido y Gastón.',
            'Entre nuestras canciones está “Por Mil Noches”.'
        ]
    },

    {
        name: 'ERREWAY',
        image: 'images/quien-soy/erreway.jpg',
        clues: [
            'Somos una banda argentina nacida a partir de una serie de televisión.',
            'Alcanzamos gran popularidad durante los primeros años de los 2000.',
            'Entre nuestros integrantes estuvieron Camila Bordonaba y Felipe Colombo.',
            'Surgimos de la serie “Rebelde Way”.',
            'Grabamos “Bonita de Más” y “Será Porque Te Quiero”.'
        ]
    },

    {
        name: 'MIRANDA!',
        image: 'images/quien-soy/miranda.jpg',
        clues: [
            'Somos un proyecto argentino de pop y electropop.',
            'Comenzamos nuestra carrera a comienzos de los años 2000.',
            'Ale Sergi y Juliana Gattas son nuestras figuras centrales.',
            'Nuestro nombre está inspirado en un actor argentino.',
            'Grabamos “Don” y “Perfecta”.'
        ]
    },

    {
        name: 'MANA',
        image: 'images/quien-soy/mana.jpg',
        clues: [
            'Somos una banda mexicana originaria de Guadalajara.',
            'Somos una de las bandas latinas más exitosas internacionalmente.',
            'Nuestro cantante es Fher Olvera.',
            'Grabamos “Rayando el Sol”.',
            'Entre nuestros éxitos está “En el Muelle de San Blas”.'
        ]
    },

    {
        name: 'CAIFANES',
        image: 'images/quien-soy/caifanes.jpg',
        clues: [
            'Somos una banda mexicana surgida durante los años 80.',
            'Fuimos fundamentales para el rock mexicano.',
            'Nuestro cantante es Saúl Hernández.',
            'Grabamos una famosa versión de “La Negra Tomasa”.',
            'Entre nuestras canciones está “Afuera”.'
        ]
    },

      {
        name: 'MOLOTOV',
        image: 'images/quien-soy/molotov.jpg',
        clues: [
            'Somos una banda mexicana formada en los años 90.',
            'Nuestra música mezcla rock, rap y funk.',
            'Muchas de nuestras letras tienen contenido político y satírico.',
            'Uno de nuestros discos se llama “¿Dónde Jugarán las Niñas?”.',
            'Grabamos “Gimme Tha Power”.'
        ]
    },

    {
        name: 'REIK',
        image: 'images/quien-soy/reik.jpg',
        clues: [
            'Somos un grupo mexicano formado en Mexicali.',
            'Comenzamos principalmente interpretando pop romántico.',
            'Nuestro cantante es Jesús Navarro.',
            'Con los años también colaboramos con artistas urbanos.',
            'Grabamos “Noviembre Sin Ti”.'
        ]
    },

    {
        name: 'SIN BANDERA',
        image: 'images/quien-soy/sin-bandera.jpg',
        clues: [
            'Somos un dúo musical.',
            'Nuestros integrantes provienen de México y Argentina.',
            'Leonel García y Noel Schajris forman el grupo.',
            'Somos conocidos principalmente por nuestras baladas románticas.',
            'Grabamos “Entra en Mi Vida”.'
        ]
    },

    {
        name: 'CAMILA',
        image: 'images/quien-soy/camila.jpg',
        clues: [
            'Somos un grupo mexicano de pop.',
            'Alcanzamos gran éxito durante los años 2000.',
            'Mario Domm es uno de nuestros integrantes principales.',
            'Nuestro primer disco se llamó “Todo Cambió”.',
            'Grabamos “Mientes”.'
        ]
    },

        {
        name: 'LA OREJA DE VAN GOGH',
        image: 'images/quien-soy/la-oreja-de-van-gogh.jpg',
        clues: [
            'Somos una banda española originaria de San Sebastián.',
            'Alcanzamos gran éxito a finales de los años 90.',
            'Amaia Montero fue nuestra primera cantante famosa.',
            'Uno de nuestros discos se llama “El Viaje de Copperpot”.',
            'Grabamos “Rosas”.'
        ]
    },

    {
        name: 'HOMBRES G',
        image: 'images/quien-soy/hombres-g.jpg',
        clues: [
            'Somos una banda española formada en Madrid.',
            'Alcanzamos enorme popularidad durante los años 80.',
            'Nuestro cantante es David Summers.',
            'Una película llevó el nombre de una de nuestras canciones.',
            'Grabamos “Devuélveme a Mi Chica”.'
        ]
    },

    {
        name: 'MECANO',
        image: 'images/quien-soy/mecano.jpg',
        clues: [
            'Fuimos un grupo español de enorme éxito.',
            'Nuestra formación estaba compuesta por dos hermanos y una cantante.',
            'Los hermanos eran Nacho y José María Cano.',
            'Nuestra cantante fue Ana Torroja.',
            'Grabamos “Hijo de la Luna”.'
        ]
    },

        {
        name: 'PIMPINELA',
        image: 'images/quien-soy/pimpinela.jpg',
        clues: [
            'Somos un dúo argentino.',
            'Nuestros integrantes son hermanos.',
            'Nuestras canciones suelen representarse como discusiones o diálogos de pareja.',
            'Somos Lucía y Joaquín Galán.',
            'Grabamos “Olvídame y Pega la Vuelta”.'
        ]
    },

    {
        name: 'NO TE VA GUSTAR',
        image: 'images/quien-soy/no-te-va-gustar.jpg',
        clues: [
            'Nos formamos en Montevideo durante los años 90.',
            'Nuestra música combina rock con distintos ritmos latinoamericanos.',
            'Nuestro cantante nació en Argentina pero creció en Uruguay.',
            'Nuestro vocalista es Emiliano Brancciari.',
            'Grabamos “Chau” y “A las Nueve”.'
        ]
    },

    {
        name: 'LA VELA PUERCA',
        image: 'images/quien-soy/la-vela-puerca.jpg',
        clues: [
            'Somos una banda uruguaya formada durante los años 90.',
            'Nuestra música combina rock, ska y otros estilos.',
            'Nuestro cantante Sebastián Teysera es conocido como “Enano”.',
            'Uno de nuestros discos se llama “De Bichos y Flores”.',
            'Grabamos “El Viejo”.'
        ]
    },

    {
        name: 'EL CUARTETO DE NOS',
        image: 'images/quien-soy/el-cuarteto-de-nos.jpg',
        clues: [
            'Somos una banda uruguaya con una larga trayectoria.',
            'Nacimos en Montevideo.',
            'Nuestras letras suelen utilizar humor, ironía y personajes.',
            'Nuestro cantante es Roberto Musso.',
            'Grabamos “Ya No Sé Qué Hacer Conmigo” y “Yendo a la Casa de Damián”.'
        ]
    },

    {
        name: 'LOS OLIMAREÑOS',
        image: 'images/quien-soy/los-olimarenos.jpg',
        clues: [
            'Somos un dúo fundamental de la música popular uruguaya.',
            'Nuestro nombre está relacionado con la ciudad de Treinta y Tres.',
            'Nuestra carrera comenzó durante la década de 1960.',
            'Nuestros integrantes son Pepe Guerra y Braulio López.',
            'Grabamos canciones emblemáticas del folclore uruguayo.'
        ]
    },

    {
        name: 'LOS IRACUNDOS',
        image: 'images/quien-soy/los-iracundos.jpg',
        clues: [
            'Somos un grupo uruguayo surgido en Paysandú.',
            'Alcanzamos enorme popularidad en Latinoamérica.',
            'Nuestra etapa más famosa tuvo como cantante a Eduardo Franco.',
            'Fuimos especialmente conocidos por nuestras canciones románticas.',
            'Grabamos “Puerto Montt”.'
        ]
    },

    {
        name: 'RÁFAGA',
        image: 'images/quien-soy/rafaga.jpg',
        clues: [
            'Somos una banda argentina de cumbia.',
            'Alcanzamos enorme popularidad a finales de los años 90.',
            'Nuestro vestuario escénico se caracterizó por un estilo muy llamativo.',
            'Ariel Puchetta es nuestro cantante más reconocido.',
            'Grabamos “Mentirosa” y “Una Ráfaga de Amor”.'
        ]
    },

    {
        name: 'LOS PALMERAS',
        image: 'images/quien-soy/los-palmeras.jpg',
        clues: [
            'Somos un grupo argentino con varias décadas de trayectoria.',
            'Estamos fuertemente asociados con la cumbia santafesina.',
            'Nuestro cantante histórico es Rubén “Cacho” Deicas.',
            'Grabamos junto a la Filarmónica de Santa Fe.',
            'Uno de nuestros mayores éxitos es “El Bombón Asesino”.'
        ]
    },

    {
        name: 'KE PERSONAJES',
        image: 'images/quien-soy/ke-personajes.jpg',
        clues: [
            'Somos un grupo argentino originario de Entre Ríos.',
            'Nuestra popularidad creció enormemente durante la década de 2020.',
            'Interpretamos principalmente cumbia.',
            'Nuestro cantante es Emanuel Noir.',
            'Entre nuestras canciones está “Adiós Amor”.'
        ]
    },

    {
        name: 'LA K’ONGA',
        image: 'images/quien-soy/la-konga.jpg',
        clues: [
            'Somos un grupo argentino originario de Córdoba.',
            'Nuestro género principal es el cuarteto.',
            'Hemos realizado colaboraciones con numerosos artistas.',
            'Grabamos una canción muy exitosa junto a Nahuel Pennisi.',
            'Esa canción se llama “Universo Paralelo”.'
        ]
    },

    {
        name: 'LOS ÁNGELES AZULES',
        image: 'images/quien-soy/los-angeles-azules.jpg',
        clues: [
            'Somos un grupo mexicano.',
            'Nuestra historia comenzó en la Ciudad de México.',
            'Somos referentes de la cumbia sonidera.',
            'Hemos regrabado nuestros clásicos junto a numerosos artistas.',
            'Grabamos “Cómo Te Voy a Olvidar”.'
        ]
    },

    {
        name: 'GRUPO 5',
        image: 'images/quien-soy/grupo-5.jpg',
        clues: [
            'Somos una agrupación peruana.',
            'Nuestra historia comenzó en la década de 1970.',
            'Estamos fuertemente vinculados con la cumbia peruana.',
            'La familia Yaipén ha sido fundamental en nuestra historia.',
            'Entre nuestras canciones está “Motor y Motivo”.'
        ]
    },

    {
        name: 'CNCO',
        image: 'images/quien-soy/cnco.jpg',
        clues: [
            'Fuimos un grupo latino formado durante un programa de televisión.',
            'Nuestra formación original tenía cinco integrantes.',
            'Fuimos creados tras el programa “La Banda”.',
            'Ricky Martin participó en nuestro desarrollo inicial.',
            'Grabamos “Reggaetón Lento”.'
        ]
    },

    {
        name: 'RBD',
        image: 'images/quien-soy/rbd.jpg',
        clues: [
            'Somos un grupo mexicano nacido a partir de una serie de televisión.',
            'Nuestra formación más famosa tuvo seis integrantes.',
            'Entre nuestros miembros están Anahí, Dulce María y Christian Chávez.',
            'Surgimos de la telenovela “Rebelde”.',
            'Grabamos “Sálvame”.'
        ]
    },

    {
        name: 'MORAT',
        image: 'images/quien-soy/morat.jpg',
        clues: [
            'Somos una banda originaria de Bogotá.',
            'Nuestros integrantes se conocen desde jóvenes.',
            'Nuestra música mezcla pop y elementos folk.',
            'Alcanzamos popularidad internacional con una colaboración con Paulina Rubio.',
            'Grabamos “Cómo Te Atreves”.'
        ]
    },

    {
        name: 'PISO 21',
        image: 'images/quien-soy/piso-21.jpg',
        clues: [
            'Somos un grupo colombiano.',
            'Nos formamos en Medellín.',
            'Nuestra música mezcla pop y sonidos urbanos.',
            'Hemos colaborado con artistas como Maluma y Manuel Turizo.',
            'Grabamos “Déjala Que Vuelva”.'
        ]
    },

    {
        name: 'JONAS BROTHERS',
        image: 'images/quien-soy/jonas-brothers.jpg',
        clues: [
            'Somos una banda estadounidense formada por hermanos.',
            'Alcanzamos fama internacional a través de Disney.',
            'Nuestros nombres son Kevin, Joe y Nick.',
            'Nos separamos durante varios años antes de reunirnos.',
            'Grabamos “Sucker”.'
        ]
    },

    {
        name: 'MÅNESKIN',
        image: 'images/quien-soy/maneskin.jpg',
        clues: [
            'Somos una banda italiana formada en Roma.',
            'Nuestro nombre proviene de una palabra danesa.',
            'Participamos en un concurso televisivo italiano antes de alcanzar fama mundial.',
            'Ganamos Eurovisión en 2021.',
            'Nuestro cantante es Damiano David.'
        ]
    },

    {
        name: 'TOKIO HOTEL',
        image: 'images/quien-soy/tokio-hotel.jpg',
        clues: [
            'Somos una banda alemana.',
            'Alcanzamos fama internacional siendo muy jóvenes.',
            'Dos de nuestros integrantes son hermanos gemelos.',
            'Esos hermanos son Bill y Tom Kaulitz.',
            'Grabamos “Monsoon”.'
        ]
    },

    {
        name: 'TWENTY ONE PILOTS',
        image: 'images/quien-soy/twenty-one-pilots.jpg',
        clues: [
            'Somos un dúo estadounidense.',
            'Nuestra formación actual está compuesta por Tyler Joseph y Josh Dun.',
            'Nuestra música mezcla varios géneros.',
            'Uno de nuestros discos se llama “Blurryface”.',
            'Grabamos “Stressed Out”.'
        ]
    },

    {
        name: 'GORILLAZ',
        image: 'images/quien-soy/gorillaz.jpg',
        clues: [
            'Nuestro proyecto nació en Inglaterra.',
            'Nuestros integrantes públicos son personajes animados.',
            'Uno de nuestros creadores también es cantante de Blur.',
            'Damon Albarn es el principal responsable musical del proyecto.',
            'Grabamos “Feel Good Inc.”.'
        ]
    },

    {
        name: 'DEPECHE MODE',
        image: 'images/quien-soy/depeche-mode.jpg',
        clues: [
            'Nos formamos en Inglaterra durante los años 80.',
            'La música electrónica y los sintetizadores son fundamentales en nuestro sonido.',
            'Dave Gahan es nuestro cantante.',
            'Uno de nuestros discos se llama “Violator”.',
            'Grabamos “Enjoy the Silence”.'
        ]
    },

    {
        name: 'DURAN DURAN',
        image: 'images/quien-soy/duran-duran.jpg',
        clues: [
            'Somos una banda británica formada a finales de los años 70.',
            'Fuimos figuras importantes de la llamada segunda invasión británica.',
            'Nuestros videoclips tuvieron gran presencia durante los primeros años de MTV.',
            'Nuestro cantante es Simon Le Bon.',
            'Grabamos “Hungry Like the Wolf”.'
        ]
    },

    {
        name: 'A-HA',
        image: 'images/quien-soy/a-ha.jpg',
        clues: [
            'Somos una banda originaria de Noruega.',
            'Alcanzamos fama mundial durante los años 80.',
            'Nuestro cantante es Morten Harket.',
            'Nuestro videoclip más famoso combina animación y acción real.',
            'Grabamos “Take on Me”.'
        ]
    },

    {
        name: 'EUROPE',
        image: 'images/quien-soy/europe.jpg',
        clues: [
            'Somos una banda sueca.',
            'Alcanzamos enorme popularidad durante los años 80.',
            'Nuestro cantante es Joey Tempest.',
            'Nuestro mayor éxito comienza con un famoso riff de teclado.',
            'Grabamos “The Final Countdown”.'
        ]
    },

    {
        name: 'SCORPIONS',
        image: 'images/quien-soy/scorpions.jpg',
        clues: [
            'Somos una banda alemana con una carrera iniciada en los años 60.',
            'Alcanzamos enorme popularidad internacional durante los años 80.',
            'Nuestro cantante histórico es Klaus Meine.',
            'Grabamos una famosa balada relacionada con los cambios políticos en Europa.',
            'Esa canción es “Wind of Change”.'
        ]
    },

    {
        name: 'THE CURE',
        image: 'images/quien-soy/the-cure.jpg',
        clues: [
            'Somos una banda inglesa formada durante los años 70.',
            'Nuestra estética estuvo muy vinculada al rock gótico.',
            'Nuestro cantante es conocido por su cabello y maquillaje característicos.',
            'Nuestro líder es Robert Smith.',
            'Grabamos “Friday I’m in Love”.'
        ]
    },

    {
        name: 'RADIOHEAD',
        image: 'images/quien-soy/radiohead.jpg',
        clues: [
            'Somos una banda inglesa originaria de Oxfordshire.',
            'Nuestro cantante es Thom Yorke.',
            'Uno de nuestros discos más aclamados se llama “OK Computer”.',
            'Nuestro primer gran éxito internacional apareció en los años 90.',
            'Grabamos “Creep”.'
        ]
    },

    {
        name: 'R.E.M.',
        image: 'images/quien-soy/rem.jpg',
        clues: [
            'Fuimos una banda estadounidense formada en Georgia.',
            'Nuestro cantante fue Michael Stipe.',
            'Fuimos una de las bandas fundamentales del rock alternativo.',
            'Grabamos “Everybody Hurts”.',
            'Uno de nuestros mayores éxitos es “Losing My Religion”.'
        ]
    },

    {
        name: 'THE DOORS',
        image: 'images/quien-soy/the-doors.jpg',
        clues: [
            'Nos formamos en Los Ángeles durante los años 60.',
            'Nuestro tecladista fue Ray Manzarek.',
            'Nuestro cantante murió a los 27 años.',
            'Nuestro vocalista fue Jim Morrison.',
            'Grabamos “Light My Fire”.'
        ]
    },

    {
        name: 'THE BEACH BOYS',
        image: 'images/quien-soy/the-beach-boys.jpg',
        clues: [
            'Nos formamos en California durante los años 60.',
            'Varias de nuestras primeras canciones estaban relacionadas con surf y automóviles.',
            'Brian Wilson fue fundamental en nuestra música.',
            'Uno de nuestros discos más importantes es “Pet Sounds”.',
            'Grabamos “Surfin’ U.S.A.”.'
        ]
    },

    {
        name: 'THE WHO',
        image: 'images/quien-soy/the-who.jpg',
        clues: [
            'Somos una banda británica formada durante los años 60.',
            'Pete Townshend es nuestro guitarrista.',
            'Nuestro baterista Keith Moon fue famoso por su comportamiento explosivo.',
            'Creamos la ópera rock “Tommy”.',
            'Grabamos “My Generation”.'
        ]
    },

    {
        name: 'IRON MAIDEN',
        image: 'images/quien-soy/iron-maiden.jpg',
        clues: [
            'Somos una banda inglesa de heavy metal.',
            'Nuestra mascota se llama Eddie.',
            'Nuestro bajista y fundador es Steve Harris.',
            'Nuestro cantante más reconocido es Bruce Dickinson.',
            'Grabamos “The Trooper” y “Fear of the Dark”.'
        ]
    },

    {
        name: 'BLACK SABBATH',
        image: 'images/quien-soy/black-sabbath.jpg',
        clues: [
            'Nos formamos en Birmingham, Inglaterra.',
            'Somos considerados fundamentales para el nacimiento del heavy metal.',
            'Nuestro guitarrista Tony Iommi sufrió un accidente que afectó sus dedos.',
            'Nuestro cantante original fue Ozzy Osbourne.',
            'Grabamos “Paranoid”.'
        ]
    },

    {
        name: 'MÖTLEY CRÜE',
        image: 'images/quien-soy/motley-crue.jpg',
        clues: [
            'Nos formamos en Los Ángeles durante los años 80.',
            'Fuimos una de las bandas más representativas del glam metal.',
            'Nuestro baterista es Tommy Lee.',
            'Nuestra historia fue llevada a la película “The Dirt”.',
            'Grabamos “Kickstart My Heart”.'
        ]
    },

    {
        name: 'DEF LEPPARD',
        image: 'images/quien-soy/def-leppard.jpg',
        clues: [
            'Somos una banda británica de rock.',
            'Alcanzamos enorme popularidad durante los años 80.',
            'Nuestro baterista Rick Allen continuó tocando tras perder un brazo.',
            'Uno de nuestros discos más famosos es “Hysteria”.',
            'Grabamos “Pour Some Sugar on Me”.'
        ]
    },

    {
        name: 'PANIC! AT THE DISCO',
        image: 'images/quien-soy/panic-at-the-disco.jpg',
        clues: [
            'Nuestro proyecto nació en Las Vegas.',
            'Comenzamos como una banda durante los años 2000.',
            'Con el tiempo el proyecto quedó principalmente asociado a Brendon Urie.',
            'Nuestro primer disco tuvo un título extremadamente largo.',
            'Grabamos “I Write Sins Not Tragedies”.'
        ]
    },

    {
        name: 'MY CHEMICAL ROMANCE',
        image: 'images/quien-soy/my-chemical-romance.jpg',
        clues: [
            'Nos formamos en Nueva Jersey.',
            'Nuestro cantante es Gerard Way.',
            'Nuestra estética tuvo enorme influencia durante los años 2000.',
            'Uno de nuestros discos se llama “The Black Parade”.',
            'Grabamos “Welcome to the Black Parade”.'
        ]
    },

    {
        name: 'FALL OUT BOY',
        image: 'images/quien-soy/fall-out-boy.jpg',
        clues: [
            'Nos formamos cerca de Chicago.',
            'Somos una de las bandas asociadas al pop punk de los años 2000.',
            'Nuestro bajista es Pete Wentz.',
            'Nuestro cantante es Patrick Stump.',
            'Grabamos “Dance, Dance” y “Centuries”.'
        ]
    },

    {
        name: 'SIMPLE PLAN',
        image: 'images/quien-soy/simple-plan.jpg',
        clues: [
            'Somos una banda canadiense.',
            'Alcanzamos gran popularidad durante los años 2000.',
            'Nuestro cantante es Pierre Bouvier.',
            'Fuimos parte importante de la ola pop punk de esa década.',
            'Grabamos “Welcome to My Life”.'
        ]
    }

];



const artistName = document.getElementById('artistName');
const clueNumber = document.getElementById('clueNumber');
const clueProgress = document.getElementById('clueProgress');
const clueText = document.getElementById('clueText');
const pointsValue = document.getElementById('pointsValue');
const statusText = document.getElementById('statusText');

const newBtn = document.getElementById('newBtn');
const nextClueBtn = document.getElementById('nextClueBtn');
const correctBtn = document.getElementById('correctBtn');
const wrongBtn = document.getElementById('wrongBtn');

let usedArtists = [];
let currentArtist = null;
let clueIndex = 0;
let roundFinished = false;


function getRandomArtist() {

    let available = ARTISTS.filter(
        artist => !usedArtists.includes(artist.name)
    );

    if(!available.length) {
        usedArtists = [];
        available = [...ARTISTS];
    }

    return available[
        Math.floor(Math.random() * available.length)
    ];
}


function newArtist() {

    currentArtist = getRandomArtist();

    usedArtists.push(currentArtist.name);

    clueIndex = 0;
    roundFinished = false;

    artistName.textContent = currentArtist.name;

    showCurrentClue();

    nextClueBtn.disabled = false;
    correctBtn.disabled = false;
    wrongBtn.disabled = false;

    newBtn.disabled = true;

    statusText.textContent =
        'Ronda en juego. El participante puede responder en cualquier momento.';
        publishWho();
}


function showCurrentClue() {

    if(!currentArtist) return;

    clueNumber.textContent =
        `PISTA ${clueIndex + 1}`;

    clueProgress.textContent =
        `${clueIndex + 1} / 5`;

    clueText.textContent =
        currentArtist.clues[clueIndex];

    pointsValue.textContent =
        Math.max(1, 5 - clueIndex);

    if(clueIndex >= 4) {
        nextClueBtn.disabled = true;
    }
}


function nextClue() {

    if(
        !currentArtist ||
        roundFinished ||
        clueIndex >= 4
    ) {
        return;
    }

    clueIndex++;

    showCurrentClue();

    const points =
        Math.max(1, 5 - clueIndex);

    statusText.textContent =
        `Pista ${clueIndex + 1} mostrada. Ahora vale ${points} punto${points === 1 ? '' : 's'}.`;
        publishWho();
}


function markCorrect() {

    if(!currentArtist || roundFinished) return;

    roundFinished = true;

    const points =
        Math.max(1, 5 - clueIndex);

    statusText.textContent =
        `✓ ¡CORRECTO! ${currentArtist.name} · +${points} punto${points === 1 ? '' : 's'}.`;

    finishRound();
    publishWho();
}


function markWrong() {

    if(!currentArtist || roundFinished) return;

    roundFinished = true;

    statusText.textContent =
        `✕ INCORRECTO · Era ${currentArtist.name}.`;

    finishRound();
    publishWho();
}


function finishRound() {

    nextClueBtn.disabled = true;
    correctBtn.disabled = true;
    wrongBtn.disabled = true;

    newBtn.disabled = false;
}


newBtn.addEventListener('click', newArtist);
nextClueBtn.addEventListener('click', nextClue);
correctBtn.addEventListener('click', markCorrect);
wrongBtn.addEventListener('click', markWrong);
const WHO_STATE_KEY = 'hitmaniaTVState';

const WHO_BC =
    window.BroadcastChannel
        ? new BroadcastChannel('hitmania-tv')
        : null;

let whoTVWindow = null;


function whoSnapshot() {

    return {
        view: 'quien-soy',

        updatedAt: Date.now(),

        artist: currentArtist?.name || '',
        image: currentArtist?.image || '',

        clueIndex: clueIndex,

        clue:
            currentArtist
                ? currentArtist.clues[clueIndex]
                : 'Esperando una nueva ronda...',

        points:
            currentArtist
                ? Math.max(1, 5 - clueIndex)
                : 5,

        result:
            roundFinished
                ? statusText.textContent.startsWith('✓')
                    ? 'correct'
                    : 'wrong'
                : null
    };
}


function sendWhoState(s) {

    try {
        localStorage.setItem(
            WHO_STATE_KEY,
            JSON.stringify(s)
        );
    } catch {}

    try {
        WHO_BC?.postMessage(s);
    } catch {}

    try {
        if(
            whoTVWindow &&
            !whoTVWindow.closed
        ) {
            whoTVWindow.postMessage({
                type: 'HITMANIA_STATE',
                state: s
            }, location.origin);
        }
    } catch {}

    fetch('/estado?t=' + Date.now(), {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(s),

        cache: 'no-store'

    }).catch(() => {});
}


function publishWho() {

    sendWhoState(
        whoSnapshot()
    );
}


function openWhoTV() {

    whoTVWindow = window.open(
        '/tv-v3.html?ts=' + Date.now(),
        'hitmania_tv'
    );

    setTimeout(() => {
        publishWho();
    }, 700);
}


const openTVBtn =
    document.getElementById('openTVBtn');

openTVBtn.addEventListener(
    'click',
    openWhoTV
);