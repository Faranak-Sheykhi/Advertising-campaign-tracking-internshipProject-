<template>
  <div id="RecentAd">
    <section id="recent-ad">
      <div class="ad-title">
        <img src="../assets/images/recentAd.svg" alt="آیکون+">
        <h2 style="margin-right:10px;">تبلیغات اخیر</h2>
      </div>
      <div class="recent-ad-box">
        <div class="recent-ad-boxes" v-for="(ad,index) in recentAds" :key="index">
          <div style="position: relative;">
            <div id="recent-ad-titles">
              <div style="display: flex; align-items:center;">
                <img src="../assets/images/medad.svg" alt="iconمداد">
                <p id="recent-ad-title">{{ad.title}}</p>
              </div>
              <p id="p-date">{{ad.date}}</p>
            </div>
            <div style="margin-bottom=10px;">
            <p id="ad-text">
            {{ad.description}}
            </p>
            </div>
            <router-link to="/more-info"><a href="#" class="more-link">بیشتر</a></router-link>
          </div>
        </div>
      </div>
      <div id="ad-page-number">
        <div class="page-number">قبلی</div>
        <div id="middle-page-number">1</div>
        <div class="page-number">بعدی</div>
      </div>
    </section>
  </div>
</template>

<script>
    export default {
        name : 'RecentAd',

        props: {
            
        },
        data(){
            return{
                 recentAds: [
            {
                title: 'هنوزم اینجا پر از ایده های خفن برای تو! ',
                description: 'تخفیف تا ۳۰ درصد در مدل‌های منتخب',
                date: '1404/01/15'
            },
            {
                title: 'استخدام برنامه‌نویس Vue',
                description: 'به صورت تمام‌وقت / دورکاری',
                date: '1404/01/10'
            },
            {
                title: 'تبلیغ ویژه نوروز',
                description: 'پکیج تبلیغات دیجیتال با ۲۰٪ تخفیف',
                date: '1404/01/05'
            }
        ]
                
            }
        },
        computed: {
            
        }
    };
</script>

 <style>
        .recent-ad-box {
            width: 100%;
            box-shadow: 3px 3px 17px rgb(70, 14, 230, 55%);
            border: 1px rgb(108, 70, 228) solid;
            border-radius: 5px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            position:relative;
        }

        .recent-ad-boxes {
            border-top: 1px rgba(70, 14, 230, 29%) solid;
            width: 90%;
            display: flex;
            padding: 15px;
        }

        #recent-ad-titles {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
        }

        #recent-ad h2 {
            font-size: 30px;
        }

        #recent-ad-title {
            font-weight: 600;
        }

        #p-date {
            color: rgba(51, 51, 51, 41%);
            position:absolute;
            right:830px;
        }

        #ad-text {
            color: rgba(51, 51, 51, 59%);
            width: 100%;
            margin-top: 10px;
            margin-bottom: 10px;
        }
        #ad-text p{
            width:80%;
            margin-bottom:50px;
        }
        #recent-ad-titles img {
            width: fit-content;
            height: fit-content;
            margin-left: 10px;
        }
        
        .more-link{
            position:absolute;
            right:830px;
            bottom:10px;
        }

        #ad-page-number {
            display: flex;
            color: white;
            justify-content: center;
            margin-bottom: 12px;
            margin-top: 12px;

        }

        .page-number {
            width: 31px;
            height: 27px;
            background-color: rgba(91, 48, 221, 0.685);
            border-radius: 7px;
            padding: 4px 7px;
            cursor: pointer;
        }

        #middle-page-number {
            width: 37px;
            height: 33px;
            background-color: rgb(91, 48, 221);
            margin: 0px 4px;
            padding: 4px 13px;
            border-radius: 7px;
            font-size: larger;
        }

        #recent-ad {
            margin-bottom: 115px;
        }
    </style>
