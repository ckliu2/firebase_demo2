const admin = require("firebase-admin");

// 這邊請改成你的實際 JSON 檔路徑
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// 推播目標的裝置 token
const registrationToken = 'csGsKjXlSRyWyDZQEqyRwq:APA91bGbZ95Hyus9XCZ0KVubUgIeOQ7do850DSTvyF-TsIpkFFlUdorukcHopBIt4lFJw2GjaDHbPTdRngWJdmYxKGkBYQZ9CEBk62wIGkWN1fgUZbyTItU'; //ChongKai_HTC

//const registrationToken = 'eRgsI1-WRDCT89-UqxfnAH:APA91bEF9fOQvx0svQLB0y-Ld_wGRtPCOcrq-2sMFiWlq0iJAbbih7Dv7PPxIcSwcxwJRrjWjf_QzN-uxCvNmDs9dZPEN4CGQLP0ycMuVBfKrpuf3Bfg4fc'; //測試機


//const registrationToken = 'fhBvuu2VzELagibMq-njb1:APA91bE1EAp4IdPDVJ4eQ4n2qUW6BOLiABm5yrgRvbYKirZIEL_CFUrJz4BtpNtv6Pn82V4T6RhnZoJ0rvArXUWANkq-Lo5Ujjv_ZsfG6oe3U7RxH-LeZRp57szriqkWDyXgGwqNVyKm'; //Winnie 

// 推播內容
/*
const message = {
  notification: {
    title: 'firebase',
    body: 'body...'
  },
  token: registrationToken,
};
*/

const message = {
  token: registrationToken, 
  notification: {
    title: "📷 firebase我研究好了",
    body: "我跟工程師交接，也跟你說，下次幫把拿靶，讓我練習一下...",
    image: "https://upload.cc/i1/2025/08/08/tkLXw1.jpg"
  }, 
  android: {
    notification: {
      image: "https://upload.cc/i1/2025/08/08/tkLXw1.jpg"
    }
  }, 
  apns: {
    payload: {
      aps: {
        alert: {
          title: "📷 firebase我研究好了",
          body: "我跟工程師交接，也跟你說，下次幫把拿靶，讓我練習一下...",
        },
        mutableContent: true
      }
    },
    fcmOptions: {
      image: "https://upload.cc/i1/2025/08/08/tkLXw1.jpg"
    }
  }
};

// 發送推播
admin.messaging().send(message)
  .then((response) => {
    console.log('推播成功:', response);
  })
  .catch((error) => {
    console.log('推播失敗:', error);
  });