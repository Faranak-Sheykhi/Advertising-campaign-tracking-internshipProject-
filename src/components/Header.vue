<template>
<div id="Header" dir='rtl'>
        <div id="menu">
            <nav id="nav">
                <div><img src="../assets/images/logo1.png" alt="menu_icon" id="logo"></div>
                <div id="ul_div">
                    <ul id="menu-ul">
                        <div class="div-li">
                            <img src="../assets/images/u18.svg" alt="">
                            <li>اساتید</li>
                        </div>
                        <div class="div-li">
                            <img src="../assets/images/u18.svg" alt="">
                            <li>کارگاه ها</li>
                        </div>
                        <div class="div-li">
                            <img src="../assets/images/u18.svg" alt="">
                            <li>دوره ها</li>
                        </div>
                        <div class="div-li" @click="toggleSubmenu">
                            <img src="../assets/images/u18.svg" alt="" >
                            <li>دانشجویان</li>
                        </div>
                    </ul>
                </div>
                <div id="profile-button">
                    حساب کاربری
                </div>
            </nav>
        </div>
        <SubMenu :isVisible="isSubmenuVisible"/>
   </div>
</template>


<script>
import SubMenu from './SubMenu.vue';

export default {
  name: 'Header',
  props: {
  },
  components: {
    SubMenu,
  },
   data() {
    return {
      isSubmenuVisible: false,
    };
  },
  methods: {
    toggleSubmenu() {
      this.isSubmenuVisible = !this.isSubmenuVisible; 
    },
  },
};
</script>

<style scoped>
.main{
    height:100lvh;
    display: flex;
    flex-direction: column;
    width: 1000px;
    margin: auto;
    position: relative;
}

#header{
    posision:relative;
}

#menu{
background-color: rgba(70,23,216,80%);
border-bottom-left-radius: 55px;
border-bottom-right-radius: 55px;
box-shadow: 0px 5px 10px rgb(70,14,230,55%);
posision:relative;
z-index: 70;
}

#logo{
    height: 80px;
    width: 80px;
    margin-top: 5px;
    margin-bottom: 5px;
}
#nav{
    color: white;
    display: flex;
    justify-content: space-around;
    align-items: center;
}

#menu-ul{
    text-decoration:none;
    display: flex;
    flex-direction: row-reverse;
    justify-content: space-between;
    align-items: center;
    list-style: none;
    font-weight: 600;
    font-size:22px;
}

.ul_div{
    display: flex;
    align-items: center;
    justify-content:space-around;

}
.div-li{
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0px 10px;
}

#menu-ul li{
    padding-left: 10px;
    padding-right: 10px;
    margin: 5px;
}

#profile-button{
    width: 120px;
    height: 45px;
    color: rgba(70,23,216,80%);
    background-color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    box-shadow: 5px 6px 10px rgb(0,0,128,24%);
    font-weight:bold;
}
</style>
