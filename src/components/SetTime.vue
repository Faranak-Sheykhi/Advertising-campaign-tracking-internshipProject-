<template>
    <div id="SetTime" class="main">
        <section id="setTime">
                <div class="add-doc-info-subtitles">
                    <img src="../assets/images/setTime.svg" alt="آیکون فیلتر">
                    <h2 style="margin-right: 7px;">تنظیم زمان ارسال</h2>
                </div>
                <div id="inner-setTime">
                    <ul>
                    <li><h4>چه زمانی ارسال شود؟</h4></li>
                    <div>
                        <input type="datetime-local" id="what-time">
                    </div>
                    <li><h4>تنظیم تکرار زمان‌بندی</h4></li>
                    </ul>
                <div class="schedule-box">


    <label class="row">
        <input type="checkbox" id="repeat-toggle">
        <span>تکرار شونده</span>
    </label>

    <div class="repeat-section">
        
        <div class="section-title">تکرار در روزهای:</div>
        <div class="days-row">
            <label><input type="checkbox"> شنبه</label>
            <label><input type="checkbox"> یکشنبه</label>
            <label><input type="checkbox"> دوشنبه</label>
            <label><input type="checkbox"> سه‌شنبه</label>
            <label><input type="checkbox"> چهارشنبه</label>
            <label><input type="checkbox"> پنجشنبه</label>
            <label><input type="checkbox"> جمعه</label>
        </div>

        <div class="section-title">در بازه زمانی:</div>
        <div class="time-row">
            <label>از ساعت: <input type="time" value="09:00"></label>
            <label>تا ساعت: <input type="time" value="17:00"></label>
        </div>

        <div class="section-title">تکرار تا تاریخ (اختیاری):</div>
        <div class="date-row">
            <input type="date">
        </div>

    </div>

</div>
                    <button type="submit" id="btn">تائید و ارسال</button>
                </div>
            </section>
    </div>
</template>


<script>
    export default{
        name:'SetTime',
        
    };
</script>

<style>
#what-time{
margin-right:6px;
}

.setTime{
    margin-right:20px;
}

.add-doc-info-subtitles{
    display: flex;
    font-size: 14px;
    align-items: center;
}

#setTime input{
    border: 1px rgba(70,14,230,55%) solid;
    border-radius: 5px;
    padding: 5px;
}

#inner-setTime{
    margin-right: 30px;
    margin-bottom: 70px;
    text-align:right;
}


#inner-setTime ul li {
    font-weight: 500;
    font-size: 18px;
}

#btn{
    float: left;
    width: 135px;
    height: 52px;
    margin-left: 50px;
    margin-top:25px;
    margin-bottom:50px;
    border: none;
    border-radius: 10px;
    background-color: rgb(91, 48, 221);
    box-shadow: 5px 5px 5px rgba(86,42,220,59%);
    color: white;
    font-size:large;
    font-weight: bold;
    margin-bottom: 40px;
}

.schedule-box {
    width: 85%;
    background: #ffffff;
    padding: 20px 25px;
    border-radius: 10px;
    border: 1px solid rgb(91, 48, 221);
    font-family: sans-serif;
    direction: rtl;
    margin-right:45px
}

.schedule-box h3 {
    font-size: 18px;
    margin-bottom: 20px;
    text-align:right;
}

.row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 15px;
}

.repeat-section {
    border-top: 1px solid #eee;
    margin-top: 15px;
    padding-top: 15px;
}

.section-title {
    margin: 10px 0 5px;
    font-weight: bold;
    text-align:right;
}

.days-row {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
    margin-bottom: 15px;
}

.days-row label {
    display: flex;
    gap: 5px;
    align-items: center;
    padding: 6px 8px;
    background: #f7f7f7;
    border-radius: 6px;
    cursor: pointer;
}

.time-row {
    display: flex;
    gap: 20px;
    margin-bottom: 15px;
}

.time-row label {
    display: flex;
    gap: 8px;
    align-items: center;
}

.date-row input {
    width: 150px;
    padding: 6px;
}

.save-btn {
    width: 100%;
    padding: 12px;
    background: #621fd4;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 15px;
    cursor: pointer;
    margin-top: 20px;
}

.save-btn:hover {
    background: #3a009e;
}

</style>

