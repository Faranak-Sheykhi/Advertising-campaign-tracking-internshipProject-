<template>
    <div id="Message">
        <section class="add-doc-info">
                <div class="add-doc-info-subtitles">
                    <img src="../assets/images/message.svg" alt="آیکون فیلتر">
                    <h2>متن پیام تبلیغ</h2>
                </div>
                <div id="message">
                    <div id="inner-message">
                        <p>{{message}}</p>
                        <img src="../assets/images/3dot.svg" alt="3-dot">
                    </div>
                    <div id="message-input">
                        <div><input type="text" placeholder="پیام خود را وارد کنید." v-model="message"></div>
                        <img src="../assets/images/send.svg" alt="">
                    </div>
                </div>
            </section>
    </div>
</template>

<script>
    export default{
        name:'Message',
        props:{

        },
        data(){
            return{
                message:''
            }
        }
    };
</script>

<style>
.add-doc-info{
    border-bottom: 1px rgba(70, 14, 230, 36%) solid;
    padding: 10px;
    padding-bottom: 21px;
}

.add-doc-info-subtitles{
    display: flex;
    font-size: 14px;
    align-items: center;
}

#message{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    box-shadow: 3px 3px 17px rgb(70,14,230,55%);
    border: 1px rgb(108, 70, 228) solid;
    border-radius: 5px;
    padding: 5px 0px;
}
                 
#inner-message{
    width: 97%;
    border: 2px rgba(108,70,224,35%) solid;
    border-radius: 5px;
    height: 150px;
    display: flex;
    justify-content:space-between;
    align-items: start;
    padding: 8px;
    color:rgb(92, 92, 92);
}



#message-input{
    display: flex;
    align-items: center;
}

#message-input input{
    width: 905px;
    height: 40px;
    border: 1px rgba(70,14,230,55%) solid;
    border-radius: 5px;
}
</style>