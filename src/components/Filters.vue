<template>
    <div id="Filters">
         <section class="add-doc-info">
                <div class="add-doc-info-subtitles">
                    <img src="../assets/images/filter.svg" alt="آیکون فیلتر">
                    <h2>اعمال فیلتر ها</h2>
                </div>
                <div id="filters-box">
                    <div class="inner-filters-boxes" id="info-std-box">
                        <div id="info-std-title" class="filters-title-style">
                            <img src="../assets/images/info.svg" alt="info-std-ico"
                                style="height: 28px; width: 28px; margin-left: 11px;">
                            <h4>اطلاعات دانشجو</h4>
                        </div>
                        <div>
                            <div class="filters-title-style">
                                <img src="../assets/images/circle.svg" alt="city" style="margin-left: 7px;">
                                <h5 style="margin-top: 0px;">شهر محل دوره :</h5>
                            </div>
                            <select name="" id="">
                                <option v-for='city in cities' :key='city'>{{city}}</option>
                            </select>
                        </div>
                        <div>
                            <div class="filters-title-style">
                                <img src="../assets/images/circle.svg" alt="city" style="margin-left: 7px;">
                                <h5>مرکز محل دوره :</h5>
                            </div>
                            <select name="" id="">
                                <option v-for="institue in institue" :key='institue'>{{institue}}</option>
                            </select>
                        </div>
                        <div>
                            <div class="filters-title-style">
                                <img src="../assets/images/circle.svg" alt="city" style="margin-left: 7px;">
                                <h5>سن :</h5>
                            </div>
                            <input type="number" style="width: 30px;" min="0" max="100"><span> تا </span><input type="number"
                                style="width: 30px;" min="0" max="100">
                        </div>
                        <div>
                            <div class="filters-title-style">
                                <img src="../assets/images/circle.svg" alt="city" style="margin-left: 7px;">
                                <h5>جنسیت :</h5>
                            </div>
                            <input type="radio" name="sex">
                            <label for="">آقا</label>
                            <input type="radio" name="sex">
                            <label for="">خانم</label>
                            <input type="radio" name="sex">
                            <label for="">هردو</label>
                        </div>
                    </div>
                    <div class="inner-filters-boxes">
                        <div id="pre-courses-titels" class="filters-title-style">
                            <img src="../assets/images/preCourses.svg" alt="info-std-ico"
                                style="height: 28px; width: 28px; margin-left: 7px;">
                            <h4>دوره های گذرانده شده</h4>
                        </div>
                        <select name="" id="" multiple>
                            <option value="">انگلیسی A1</option>
                            <option value="">انگلیسی A2</option>
                            <option value="">انگلیسی C1</option>
                        </select>
                    </div>
                    <div class="inner-filters-boxes">
                        <div id="pre-courses-titels" class="filters-title-style">
                            <img src="../assets/images/lastCourse.svg" alt="info-std-ico"
                                style="height: 28px; width: 28px; margin-left: 11px;">
                            <h4>آخرین دوره</h4>
                        </div>
                        <select name="" id="">
                            <option value="">انگلیسی A1</option>
                            <option value="">انگلیسی A2</option>
                            <option value="">انگلیسی C1</option>
                        </select>
                    </div>
                    <div class="inner-filters-boxes" style="border-left:none ;">
                        <div id="last-ad-titels" class="filters-title-style">
                            <img src="../assets/images/calender.svg" alt="info-std-ico"
                                style="height: 28px; width: 28px; margin-left: 11px;">
                            <h4>زمان ارسال آخرین تبلیغ </h4>
                        </div>
                        <input type="date">
                    </div>
                </div>
            </section>
    </div>
</template>

<script>
    export default{
        name:'Filters',
        props:{
            
        },
        data(){
            return{
                cities:['شیراز','مشهد','تهران','بندرعباس'],
                institue:['وکیل آباد','راهنمایی','اندیشه']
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

.filters-title-style{
    display: flex;
    align-items: baseline;
}

.inner-filters-boxes{
    border-left: 2px rgb(70,14,230,55%) solid;
    text-align: center;
    display: flex;
    flex-direction: column;
    padding: 0px 30px;
    
}

#filters-box{
    display: flex;
    justify-content: center;
    box-shadow: 3px 3px 17px rgb(70,14,230,55%);
    border: 1px rgb(108, 70, 228) solid;
    border-radius: 5px;
    font-size: larger;
    padding: 15px 0px;
}

#filters-box input{
    border: 1px rgba(70,14,230,55%) solid;
    border-radius: 5px;
}

#info-std-box h5{
    margin-bottom: 0px;
}

#info-std-box{
    margin-bottom: 5px;
    padding-bottom: 5px;
}
</style>