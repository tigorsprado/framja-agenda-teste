export const environment = {
    production: true,
    logotipoFramja: "assets/img/logomarca-framja.png",
    firebase: {
      apiKey: "AIzaSyDK-4MudeXj-hffmbsEklfI8CV2F7Jdj48",
      authDomain: "framja-prod.firebaseapp.com",
      databaseURL: "https://framja-prod-default-rtdb.firebaseio.com",
      projectId: "framja-prod",
      storageBucket: "framja-prod.appspot.com",
      messagingSenderId: "830530681106",
      appId: "1:830530681106:web:ac32a4ad856ffda236dbcb",    
      urlAuth: "https://www.googleapis.com/identitytoolkit/v3/relyingparty",
    },
    recaptcha: {
      siteKey: '6LdlKV4qAAAAAAjjS3qycE1J0UJIDhzFSyY1466o'  
    },
    baseUrlApi:  "https://framja-prod-default-rtdb.firebaseio.com",
    auth: {
      email: "aplicacao@framja.app.br",
      password: "QtG@K387#b"
    },
    emailPattern: /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    storage: {
      agendaCliente: "agendaCliente",
      agendaEstouCientePolitica: "agendaEstouCientePolitica",
      agendaTokenAuth: "agendaTokenAuth",
      agendaExpiraToken: "agendaExpiraToken",
      agendaRefreshTokenAuth: "agendaRefreshTokenAuth"
    }
  };
  