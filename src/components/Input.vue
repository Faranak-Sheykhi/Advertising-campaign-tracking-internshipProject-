<template>
    <div id="Input">
        <section class="add-doc-info">
                <div id="add-doc-info-title">
                    <img src="../assets/images/plusTitle.svg" alt="آیکون افزودن تبلیغ جدید"
                        style="height: 36px; width: 39; margin-left: 11px;">
                    <h1>افزودن تبلیغ جدید</h1>
                </div>
                <div class="add-doc-info-subtitles">
                    <img src="../assets/images/pin.svg" alt="آیکون سنجاق"
                        style="width: 29px; height: 31px; margin-left: 11px;">
                    <h2>افزودن فایل اطلاعات دانشجویان</h2>
                </div>
                <div id="ad-doc-checkboxes">
                    <div>
                        <input type="radio" name="file">
                        <label for="">دستی</label>
                        <input type="file" style="width: auto;">
                    </div>
                    <div>
                        <input type="radio" name="file">
                        <label for="">خودکار(سامانه رویش)</label>
                    </div>
                </div>
            </section>
    </div>
</template>

<script>
    export default {
        name : 'Input',
        props:{
            fileInfo : Boolean,
        }
    };
</script>

<style>
#add-doc-info-title{
    display: flex;
    font-size: 15.5px;
    align-items: center;
}

.add-doc-info-subtitles{
    display: flex;
    font-size: 14px;
    align-items: center;
}

#ad-doc-checkboxes{
    margin-right: 55px;
}

#ad-doc-checkboxes{
    font-size: 18px;
    font-weight: 500;
}

#ad-doc-checkboxes input{
    width: 22px;
    height: 22px;
    margin: 0px 7px;
}

#ad-doc-checkboxes div{
    display: flex;
    align-items: center;
}

.add-doc-info{
    border-bottom: 1px rgba(70, 14, 230, 36%) solid;
    padding: 10px;
    padding-bottom: 21px;
}
</style>