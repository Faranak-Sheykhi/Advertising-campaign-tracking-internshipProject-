<template>
<div id="AddingAd">
    <section id="add-ad">
            <div class="ad-title">
                <img src="../assets/images/plusTitle.svg" alt="آیکون+" style="height: 36px; width: 39; margin-left: 11px;">
                <h2>تبلیغ جدید</h2>
            </div>
            <div id="ad-box">
                <div id="inner-ad-box">
                    <router-link to="set-ad"><img src="../assets/images/insideBoxPlus.svg" alt="آیکون به علاوه داخلbox"></router-link>
                    <p style="margin: 0px;">افزودن تبلیغ</p>
                </div>
            </div>
        </section>
</div>
</template>

<script>
    export default{
        name: 'AddingAd' ,
        props: {
        },
            
    };
</script>

<style>

.ad-title{
    display: flex;
    flex-direction: row; 
    font-weight: 600;  
    font-size: 23px; 
    align-items: center;
}

#ad-box{
    width: 100%;
    box-shadow: 3px 3px 17px rgb(70,14,230,55%);
    border: 1px rgb(108, 70, 228) solid;
    border-radius: 5px;
    display: flex;
    justify-content: center;
    align-items: center;
}

#inner-ad-box{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border: 2px rgba(70, 14, 230,51%) dashed;
    margin: 8px;
    width: 100%;
    padding: 25px;   

}

</style>