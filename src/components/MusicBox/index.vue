<template>
  <div>
    <audio id="audio"
           ref="audio"
           class="audio-player"
           controls
           autoplay
           :src="currentMusic"
           @ended="nextMusic()"/>
    <button ref="play" @click="handleUserInteraction" style="display: none;"></button>
  </div>
</template>

<script>
import {getHomeMusicList} from "@/api/music";

export default {
  name: "MusicBox",
  data() {
    return {
      showControls: true,
      musicObjectList: [],
      currentMusicIndex: 0,
    }
  },
  computed: {
    currentMusic() {
      if (this.musicObjectList.length > 0 && this.currentMusicIndex < this.musicObjectList.length) {
        return this.musicObjectList[this.currentMusicIndex].musicUrl;
      } else {
        return null; // 或者返回一个默认的音乐 URL 或其他适当的值
      }
    }
  },
  methods: {
    handleUserInteraction() {
      this.$store.state.audio.audio.play()
    },
    // 播放下一首歌
    nextMusic() {
      if (this.currentMusicIndex <= this.musicObjectList.length - 1)
        this.currentMusicIndex += 1
      else
        this.currentMusicIndex = 0
      // 延迟 100 毫秒后播放
      // 避免Uncaught (in promise) DOMException: The play() request was interrupted by a new load request. https://goo.gl/LdLk22
      // 这行代码会尝试在下一首歌曲播放之后立即调用 play() 方法，但是浏览器的自动播放策略可能会阻止这个操作。根据您之前提到的错误消息，浏览器可能会因为自动播放策略而阻止在播放期间进行新的加载请求，导致播放请求被中断。
      setTimeout(() => {
        this.$refs.audio.play();
      }, 100);
    },
    // 若其他标签页的音乐正在播放，则暂停当前标签页的音乐播放器
    pauseMusic() {
      if (localStorage.getItem("musicPlaying") === "true") {
        this.$refs.audio.autoplay = false
      } else {
        localStorage.setItem("musicPlaying", "true")
        localStorage.setItem("musicPlayPath", location.href)
        this.$refs.audio.autoplay = true
        this.$refs.audio.play()
      }
    },
  },
  watch: {
    $route(to, from) {
      if (!this.$refs.audio.paused)
        localStorage.setItem("musicPlayPath", location.href)
      // localStorage.setItem("musicPlaying", "true")
      // localStorage.setItem("musicPlayPath", location.href)
    }
  },
  mounted() {
    window.addEventListener('beforeunload', e => {
      if (location.href === localStorage.getItem("musicPlayPath")) {
        localStorage.setItem("musicPlaying", "false")
        localStorage.removeItem("musicPlayPath")
      }
    })
    // 获取音乐列表
    getHomeMusicList().then(({data}) => {
      this.musicObjectList = data
      // 因为chrome的自动播放策略，无法自动播放视频或音频
      // 组件挂载完毕后，将播放器赋值到vuex中，目的是为了使其他组件可以修改并且重新渲染组件
      this.$store.state.audio.audio = this.$refs.audio
      this.pauseMusic()

      // 以下代码是为了刷新页面后与页面交互后滚动滚轮可以自动播放
      // const mousemoveEvent = $(window).mousemove(() => {
      //   this.handleUserInteraction()
      // })
    })
  },
  beforeDestroy() {
    // 组件销毁后，必须清空vuex中的audio，否则退出登录后再次登录，会导致多重播放
    this.$store.state.audio.audio = ''
    window.removeEventListener('beforeunload', e => alert())
  },

}
</script>

<style scoped>
.audio-player {

}
</style>
