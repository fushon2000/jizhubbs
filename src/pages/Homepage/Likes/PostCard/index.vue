<template>
  <div class="post-card">
    <!-- save.other.posting不为null则显示 -->
    <div v-if="posting" class="card">
      <div class="main" @click="viewPostingDetail(pid)">
        <!-- 帖子的图片，最多显示四个，没有则显示默认图片 -->
        <div class="picture-box">
          <img src="https://img1.baidu.com/it/u=4050062314,1116360005&fm=253&fmt=auto&app=138&f=JPEG?w=889&h=500" alt="" v-if="!posting.images.length">
          <img :src="imgItem.url" alt="" v-for="imgItem in posting.images" v-if="posting.images.length">
        </div>
        <!-- 帖子标题 -->
        <div class="title">{{ posting.title }}</div>
      </div>
      <!-- 收藏时间、操作 -->
      <div class="bottom">
        <div class="save-time">收藏于 {{ save.createTime }}</div>
        <div class="operation" v-if="isHost">
          <el-popover
              placement="bottom"
              width="110"
              trigger="hover">
            <table class="operation-popover-table" style="margin: 2px 0;border-collapse: collapse;">
              <tr style="display: block; padding: 6px;" @click="removePostingSave(save.id)">
                <td style="width: 30px; text-align: center;"><font-awesome-icon :icon="['fas', 'delete-left']" flip /></td>
                <td><span>取消收藏</span></td>
              </tr>
            </table>
            <span slot="reference" style="cursor: pointer;">···</span>
          </el-popover>
        </div>
      </div>
    </div>
    <!-- save.other.posting为null则显示 -->
    <div v-if="!posting" class="card">
      <div class="main">
        <!-- 帖子的图片，最多显示四个，没有则显示默认图片 -->
        <div class="picture-box" style="display: flex;justify-content: center;align-items: center;background-color:black;">
          <button class="btn" type="button">
            <strong>SPACE</strong>
            <div id="container-stars">
              <div id="stars"></div>
            </div>

            <div id="glow">
              <div class="circle"></div>
              <div class="circle"></div>
            </div>
          </button>
        </div>
        <!-- 帖子标题 -->
        <div class="title">该帖子已被删除</div>
      </div>
      <!-- 收藏时间、操作 -->
      <div class="bottom">
        <div class="save-time">收藏于 {{ save.createTime }}</div>
        <div class="operation" v-if="isHost">
          <el-popover
              placement="bottom"
              width="110"
              trigger="hover">
            <table class="operation-popover-table" style="margin: 2px 0;border-collapse: collapse;">
              <tr style="display: block; padding: 6px;" @click="removePostingSave(save.id)">
                <td style="width: 30px; text-align: center;"><font-awesome-icon :icon="['fas', 'delete-left']" flip /></td>
                <td><span>取消收藏</span></td>
              </tr>
            </table>
            <span slot="reference" style="cursor: pointer;">···</span>
          </el-popover>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {removePostingSave} from "@/api/posting";

export default {
  name: "PostCard",
  props: ['save','selectedPostingPackage'],
  data() {
    return {
      images: [
        "https://img1.baidu.com/it/u=2841033695,3328217147&fm=253&fmt=auto&app=120&f=JPEG?w=1280&h=800",
        "https://img2.baidu.com/it/u=2864589139,1134218305&fm=253&fmt=auto&app=138&f=JPEG?w=889&h=500",
        "https://img2.baidu.com/it/u=3207721921,3451553052&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",
        "https://img2.baidu.com/it/u=3331543825,980995998&fm=253&fmt=auto&app=120&f=JPEG?w=1422&h=800",
      ],
    }
  },
  computed: {
    posting() {
      return this.save.other.posting
    },
    pid() {
      return this.save.pid
    },
    // 访问的用户是否是主人
    isHost() {
      return this.$route.params.uid === this.$store.state.user.userInfo.uid
    }
  },
  methods: {
    viewPostingDetail(pid) {
      // this.$router.push({name: 'postingDetail', params: {pid}})
      // 打开新窗口
      const { href } = this.$router.resolve({name: "postingDetail", params: {pid}});
      window.open(href, '_blank');
    },
    removePostingSave(id) {
      removePostingSave(id).then(res => {
        this.$message.info(res.data)
        this.$router.replace({name: 'overview', params: {uid: this.$route.params.uid}})
        this.$router.replace({name: 'likes', params: {uid: this.$route.params.uid}})
      })
      // this.$bus.emit("selectPostingPackage", this.selectedPostingPackage)
    }
  },

}
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  background-color: #fff;
  padding: 20px;
  box-sizing: border-box;
  color: black;
  border-radius: 6px;
  box-shadow: 0 2px 5px 1px rgba(255,255,255,.6);
  height: 100%;
}
.main {
  cursor: pointer;
  flex: 1;
}
.picture-box {
  width: 100%;
  height: 120px;
  overflow: hidden;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(25%, 1fr));
  grid-gap: 0;
}
.picture-box img {
  display: block;
  width: 100%;
  height: 120px;
  object-fit: fill;
}
.title {
  font-size: 14px;
  font-weight: bold;
  margin-top: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  /* 2表示行数，看自己需求设置超出多少行后出现... */
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.bottom {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  font-size: 12px;
}
.operation-popover-table {
  width: 100%;
  border: none;
  margin: 2px 0;
  border-collapse: collapse;
}
.operation-popover-table tr {
  cursor: pointer;
}
.operation-popover-table tr:hover{
  background-color: rgba(0, 0, 0, .08);
}

/* 帖子不存在的按钮 */
.btn {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 13rem;
  height: 3rem;
  background-size: 300% 300%;
  backdrop-filter: blur(1rem);
  border-radius: 5rem;
  transition: 0.5s;
  animation: gradient_301 5s ease infinite;
  border: double 4px transparent;
  background-image: linear-gradient(#212121, #212121),  linear-gradient(137.48deg, #ffdb3b 10%,#FE53BB 45%, #8F51EA 67%, #0044ff 87%);
  background-origin: border-box;
  background-clip: content-box, border-box;
  cursor: pointer;
}

#container-stars {
  position: absolute;
  z-index: -1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  transition: 0.5s;
  backdrop-filter: blur(1rem);
  border-radius: 5rem;
}

strong {
  z-index: 2;
  font-family: 'Avalors Personal Use';
  font-size: 12px;
  letter-spacing: 5px;
  color: #FFFFFF;
  text-shadow: 0 0 4px white;
}

#glow {
  position: absolute;
  display: flex;
  width: 12rem;
}

.circle {
  width: 100%;
  height: 30px;
  filter: blur(2rem);
  animation: pulse_3011 4s infinite;
  z-index: -1;
}

.circle:nth-of-type(1) {
  background: rgba(254, 83, 186, 0.636);
}

.circle:nth-of-type(2) {
  background: rgba(142, 81, 234, 0.704);
}

.btn:hover #container-stars {
  z-index: 1;
  background-color: #212121;
}

.btn:hover {
  transform: scale(1.1)
}

.btn:active {
  border: double 4px #FE53BB;
  background-origin: border-box;
  background-clip: content-box, border-box;
  animation: none;
}

.btn:active .circle {
  background: #FE53BB;
}

#stars {
  position: relative;
  background: transparent;
  width: 200rem;
  height: 200rem;
}

#stars::after {
  content: "";
  position: absolute;
  top: -10rem;
  left: -100rem;
  width: 100%;
  height: 100%;
  animation: animStarRotate 90s linear infinite;
}

#stars::after {
  background-image: radial-gradient(#ffffff 1px, transparent 1%);
  background-size: 50px 50px;
}

#stars::before {
  content: "";
  position: absolute;
  top: 0;
  left: -50%;
  width: 170%;
  height: 500%;
  animation: animStar 60s linear infinite;
}

#stars::before {
  background-image: radial-gradient(#ffffff 1px, transparent 1%);
  background-size: 50px 50px;
  opacity: 0.5;
}

@keyframes animStar {
  from {
    transform: translateY(0);
  }

  to {
    transform: translateY(-135rem);
  }
}

@keyframes animStarRotate {
  from {
    transform: rotate(360deg);
  }

  to {
    transform: rotate(0);
  }
}

@keyframes gradient_301 {
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
}

@keyframes pulse_3011 {
  0% {
    transform: scale(0.75);
    box-shadow: 0 0 0 0 rgba(0, 0, 0, 0.7);
  }

  70% {
    transform: scale(1);
    box-shadow: 0 0 0 10px rgba(0, 0, 0, 0);
  }

  100% {
    transform: scale(0.75);
    box-shadow: 0 0 0 0 rgba(0, 0, 0, 0);
  }
}
</style>