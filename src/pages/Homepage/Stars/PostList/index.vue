<template>
  <div class="posting-list">
    <ul class="posting-list-ul">
      <li v-for="record in postPage.records">
        <!-- 查找到帖子 -->
        <div class="posting-item" v-if="record.posting">
            <div class="posting-info">
              <h3 class="posting-title">
                <a href="javascript:void(0)" @click="viewPosting(record.pid)">{{ record.posting.title }}</a>
                <span class="posting-noAnonymityComment">{{ record.posting.noAnonymityComment === 1 ? '实名' : '匿名' }}</span>
              </h3>
              <div class="posting-tags">
                {{ record.posting.tags | tagFilter }}
              </div>
              <div class="posting-editTime">
                <!-- Updated 3 days ago -->
                最后修改时间 {{ record.posting.updateTime }}
              </div>
            </div>
            <div class="posting-actions" v-if="isHost">
              <el-popover
                  placement="bottom"
                  width="110"
                  trigger="hover"
                  :close-delay="0">
                <table class="operation-popover-table">
                  <tr style="display: block; padding: 6px;" @click="cancelStar(record.id)">
                    <td style="width: 30px; text-align: center;"><font-awesome-icon :icon="['fas', 'xmark']" /></td>
                    <td><span>取消点赞</span></td>
                  </tr>
                </table>
                <el-button class="opt-btn" slot="reference">
                  操作<i class="el-icon-arrow-down el-icon--right"></i>
                </el-button>
              </el-popover>
            </div>
          </div>
        <!-- 查找不到的帖子（帖子被删除了，但是点赞记录还在） -->
        <div class="posting-item" v-if="!record.posting">
          <div class="posting-info">
            <h3 class="posting-title">
              <a href="#">该帖子已被作者删除</a>
            </h3>
          </div>
          <div class="posting-actions" v-if="isHost">
            <el-popover
                placement="bottom"
                width="110"
                trigger="hover"
                :close-delay="0">
              <table class="operation-popover-table">
                <tr style="display: block; padding: 6px;" @click="cancelStar(record.id)">
                  <td style="width: 30px; text-align: center;"><font-awesome-icon :icon="['fas', 'xmark']" /></td>
                  <td><span>取消点赞</span></td>
                </tr>
              </table>
              <el-button class="opt-btn" slot="reference">
                操作<i class="el-icon-arrow-down el-icon--right"></i>
              </el-button>
            </el-popover>
          </div>
        </div>
      </li>
    </ul>
    <div class="pagination">
      <el-pagination
          class="custom-postingList-pagination"
          background
          layout="prev, pager, next"
          :hide-on-single-page="true"
          :page-size="postPage.size"
          :total="postPage.total"
          :current-page.sync="page"
          @current-change="getStarListByUid">
      </el-pagination>
    </div>
  </div>
</template>

<script>

import {cancelStar, getStarListByUid} from "@/api/posting";

export default {
  name: "PostList",
  filters: {
    tagFilter(tags) {
      if (tags!==""){
        let filteredTags = tags.substring(1, tags.length-1).replaceAll(",", " ")
        return filteredTags
      }
    }
  },
  data() {
    return {
      postPage: {},
      page: 1,
    }
  },
  computed: {
    // 访问人是否是本人
    isHost() {
      return this.$route.params.uid === this.$store.state.user.userInfo.uid
    },
  },
  methods: {
    getStarListByUid(page) {
      getStarListByUid(this.$route.params.uid, page).then(({data}) => {
        this.postPage = data
        console.log(this.postPage)
      })
    },
    // 取消点赞
    cancelStar(id) {
      cancelStar(id).then(res => {
        this.$message.success(res.data)
        this.getStarListByUid(this.page)
      })
    },
    // 查看帖子
    viewPosting(pid) {
      // 打开新窗口
      const { href } = this.$router.resolve({name: "postingDetail", params: {pid}});
      window.open(href, '_blank');
    },
  },
  created() {
    this.getStarListByUid(this.page)
  },
}
</script>

<style scoped>
/* 显示区域 */
.posting-list {
  background-color: #0D1117;
}

.posting-list-ul {
  display: block;
  height: 100%;

}

.posting-list-ul li {
  list-style: none;
  padding: 24px 0;
  overflow: hidden;
  border-bottom: 1px solid #30363d;
}

.posting-list-ul li:nth-child(1) {
  border-top: 1px solid #30363d;

}
.posting-item {
  display: flex;
  overflow: hidden;
}
.posting-info {
  flex: 1;
  color: #8b949e;
}

.posting-title a {
  text-decoration: none;
  color: #58a6ff;
  display: inline-block;
  max-width: 600px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  vertical-align: middle;
}

.posting-noAnonymityComment {
  border-radius: 999px;
  font-size: 12px;
  margin-left: 12px;
  border: 1px solid #99a9bf;
  color: #c9d1d9;
  padding: 2px 6px;
  display: inline-block;
  height: 16px;
  line-height: 16px;
  vertical-align: bottom;
  background-color: rgba(255, 255, 255, .3);
  font-weight: 600;
}

.posting-tags {
  margin-top: 4px;
  font-size: 14px;
}

.posting-editTime {
  margin-top: 16px;
  font-size: 12px;
}

.posting-actions {
  width: 16.66667%;
}
.opt-btn {
  background-color: #21262d;
  color: var(--homepage_font_color);
  border: 1px solid rgba(240,246,252,0.1);
  border-radius: 6px;
  padding: 8px 14px;
  font-size: 12px;
  font-weight: 600;
}
.operation-popover-table {
  width: 100%;
  border: none;
  margin: 0;
  font-size: 12px;
  border-collapse: collapse;
}
.operation-popover-table tr {
  cursor: pointer;
}
.operation-popover-table tr:hover{
  background-color: rgba(0, 0, 0, .08);
}


.pagination {
  display: flex;
  justify-content: center;
}
</style>
<style>
.custom-postingList-pagination button, .custom-postingList-pagination li {
  background-color: #21262d !important;
}
</style>
