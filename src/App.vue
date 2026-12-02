<template>
  <div id="app">
    <Header v-if="hideHeader"/>
    <router-view></router-view>
    <Footer v-if="showFooter"/>
  </div>
</template>

<script>
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default {
  name: 'App',
  components: {
    Header,
    Footer,
  },
  computed:{
    // 哪些路由隐藏头部导航栏
    hideHeader(){
      return this.$route.path !== "/login";
    },
    // 哪些路由显示页脚
    showFooter(){
      return this.$route.path === "/login"
          || this.$route.path === "/home/recommend"
          || this.$route.path === "/home/latest";
    },
  },
  methods: {
  },
  created() {
    // this.$router.push("/home")
    /*this.addOpenPageCount()*/
  },
  mounted() {
/*
    window.addEventListener('beforeunload', e => this.minusOpenPageCount())
*/
  },
  destroyed() {
/*
    window.removeEventListener('beforeunload', e => alert("removeEvent"))
*/
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
}

body {
  height: 100%;
}
#app {
  min-width: 1500px;
}
.el-popover {
  min-width: 50px!important;
}
.el-popover {
  padding: 0!important;
}
/*滚动条整体*/
body::-webkit-scrollbar {
  width: 8px;
}
/*滚动条中的滑块*/
body::-webkit-scrollbar-thumb {
  border-radius: 999px;
  background: rgba(0,0,0,0.3);
  background-clip: padding-box;
}
/*滚动条外层轨道*/
body::-webkit-scrollbar-track {
  border-radius: 0;
}
body::-webkit-scrollbar-thumb:hover{
  background-color: rgba(0, 0, 0, 0.70);
}

:root {
  --homepage_bgc: rgb(13, 17, 23);
  --homepage_nav_bgc: rgba(255,255,255,.1);
  --homepage_font_color: #c9d1d9;
  --homepage_post_color: #58a6ff;
}
/*.music-box {*/
/*  position: fixed;*/
/*  top: 55px;*/
/*  left: 0;*/
/*  z-index: 101;*/
/*}*/
</style>
