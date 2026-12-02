<template>
  <div class="follow">
    <!-- 关注列表侧边栏 -->
    <div class="sidebar">
      <ul>
        <li class="folder-item" @click="createGroupMaskVisible = !createGroupMaskVisible" v-if="isHost">
          <i class="el-icon-circle-plus-outline"></i>
          <a href="javascript:void(0);">新建分组</a>
        </li>
        <li class="folder-item" ref="li-1">
          <i class="el-icon-circle-plus-outline"></i>
          <a href="javascript:void(0);" @click="getAllFollowList">全部关注</a>
          <span class="folder-item-number">{{ followGroup.count }}</span>
        </li>
        <li class="folder-item" ref="li-2">
          <svg t="1682957986242" class="icon" viewBox="0 0 1065 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3010" id="mx_n_1682957986243" width="16" height="16"><path d="M803.012433 1024c-14.94037 0-31.829485-4.287237-47.419436-12.082213l-222.676478-111.338239-224.105557 111.208323c-14.160873 7.535143-30.400406 11.562548-47.029688 11.562548-21.696016 0-43.002284-7.015478-59.761482-19.617356-31.439736-23.514844-47.419437-64.308551-40.01421-101.334687l45.860442-237.746765-175.64679-163.694494C5.196651 473.934534-5.586399 432.880995 4.936818 396.374524l0.389749-1.169246c12.731794-38.195382 44.431363-65.088049 82.886577-70.284699l244.112662-44.431363L441.715301 57.812738C459.383913 22.60543 495.110886 0 533.046435 0c39.494545 0 76.130931 23.514844 91.590967 58.462319l109.259578 221.767064 244.112662 42.612535c38.455214 5.456483 71.064197 33.778229 81.327582 71.064197 12.082213 37.026135 2.338493 77.170261-25.463588 104.972342l-0.649581 0.649582-175.127125 164.993656 44.17153 238.136514c7.145395 38.065466-8.054808 76.52068-39.494545 100.555189-16.499366 13.381375-37.675717 20.786602-59.761482 20.786602zM533.046435 835.751332L781.57625 960.081198c7.275311 3.637655 15.719868 5.976148 21.436183 5.976148 8.834306 0 17.148947-2.728242 23.125096-7.794976l1.169246-0.909414c14.160873-10.653134 21.046435-27.412332 17.928444-43.911697l-50.017762-269.316418 197.862472-186.299923c12.082213-12.342045 16.239533-30.010657 10.912966-46.120275l-0.519665-1.688911c-4.15732-15.460036-17.668612-27.282416-33.778229-29.490992l-1.169246-0.129916L694.792185 332.585638 571.501649 82.107079c-5.976148-14.030957-22.215681-24.164425-38.58513-24.164425-16.109617 0-31.569652 10.133469-39.364629 25.593504l-122.381121 248.529815L96.138036 382.213651c-16.759198 2.07866-29.750825 13.251459-35.726973 30.530323-4.287237 15.849784 0.779498 34.817559 12.471962 46.769855l197.992387 184.481096-51.966506 269.446334c-3.11799 15.589952 4.287237 33.518396 17.928445 43.781781 6.885562 5.196651 15.719868 7.924892 24.943923 7.924892 7.145395 0 14.030957-1.688911 20.007105-4.806902l0.909413-0.389749 250.348643-124.199949z" fill="#C9D1D9" opacity=".8" p-id="3011"></path><path d="M802.752601 472.635372c-0.779498 0-1.558995 0-2.338493-0.259833l-180.583608-31.569652-80.807917-164.214159c-3.247907-6.62573-0.519665-14.550622 6.106065-17.798528 6.62573-3.247907 14.550622-0.519665 17.798528 6.106064l74.831768 152.00203 167.33215 29.23116c3.507739 0.649581 6.62573 2.598325 8.574473 5.456483 2.07866 2.858158 2.858158 6.495813 2.208577 10.003552-1.169246 6.365897-6.62573 11.042883-13.121543 11.042883z" fill="#C9D1D9" opacity=".8" p-id="3012"></path></svg>
          <a href="javascript:void(0);" @click="getDefaultFollowListByGroupId">默认分组</a>
          <span class="folder-item-number">
            <span class="fan-count">{{ defaultFollowCount }}</span>
          </span>
        </li>
        <li class="folder-item folder-item-icon"
            :class="{'active': index === lastClickedIndex }"
            v-for="(group, index) in followGroup.groupList"
            :key="index">
          <i v-if="!group.isPrivate" class="el-icon-files"></i>
          <svg v-if="group.isPrivate" t="1682317869931" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="17542" width="16" height="16"><path d="M170.666667 170.666667h194.56a42.666667 42.666667 0 0 1 40.533333 29.013333l23.04 69.973333A42.666667 42.666667 0 0 0 469.333333 298.666667h298.666667a42.666667 42.666667 0 0 1 42.666667 42.666666 42.666667 42.666667 0 0 0 85.333333 0 128 128 0 0 0-128-128h-267.946667l-13.653333-42.666666a128 128 0 0 0-121.173333-85.333334H170.666667a128 128 0 0 0-128 128v554.666667a128 128 0 0 0 128 128h256a42.666667 42.666667 0 0 0 0-85.333333H170.666667a42.666667 42.666667 0 0 1-42.666667-42.666667V213.333333a42.666667 42.666667 0 0 1 42.666667-42.666666z m725.333333 477.013333V597.333333a128 128 0 0 0-256 0v50.346667A128 128 0 0 0 554.666667 768v85.333333a128 128 0 0 0 128 128h170.666666a128 128 0 0 0 128-128v-85.333333a128 128 0 0 0-85.333333-120.32zM725.333333 597.333333a42.666667 42.666667 0 0 1 85.333334 0v42.666667h-85.333334z m170.666667 256a42.666667 42.666667 0 0 1-42.666667 42.666667h-170.666666a42.666667 42.666667 0 0 1-42.666667-42.666667v-85.333333a42.666667 42.666667 0 0 1 42.666667-42.666667h170.666666a42.666667 42.666667 0 0 1 42.666667 42.666667z" p-id="17543" fill="var(--homepage_font_color)"></path></svg>
          <a href="javascript:void(0);" @click="getFollowListByGroupId(group.id, index)">{{ group.name }}</a>
          <span class="folder-item-number">
            <span class="fan-count">{{ group.other.fanCount }}</span>
            <el-popover
                placement="bottom"
                width="100"
                trigger="hover"
                :visible-arrow="false"
                :close-delay="100">
              <table class="operation-popover-table">
                <tr style="display: block; padding: 8px 0;">
                  <td style="display:flex;justify-content: center">修改信息</td>
                </tr>
                 <tr style="display: block; padding: 8px 0;" @click="removeGroup(group.id)">
                  <td style="display:flex;justify-content: center">删除</td>
                </tr>
              </table>
              <span class="more-icon" slot="reference"><i class="el-icon-more-outline" style="transform: rotate(90deg)"></i></span>
            </el-popover>
          </span>
        </li>
      </ul>
    </div>
    <!-- 展示用户列表 -->
    <div class="list">
      <UserList v-if="followList.length" :followList="followList" :groupList="followGroup.groupList"></UserList>
    </div>
    <!-- 新建分组遮罩层 -->
    <el-dialog
        title="新建分组"
        :visible.sync="createGroupMaskVisible"
        width="20%">
      <div class="create-group-mask">
        <el-input
            v-model="newGroupName"
            placeholder="最多输入16个字"
            autofocus
            show-word-limit
            maxlength="16">
        </el-input>
        <div style="text-align:center;margin-top: 20px;">
          <el-button type="primary" size="small" @click="createGroup">确定</el-button>
          <el-button size="small" @click="createGroupMaskVisible = !createGroupMaskVisible">取消</el-button>
        </div>
      </div>
    </el-dialog>
    <!-- 分组名不能为空遮罩层 -->
    <el-dialog
        title="错误提示"
        :visible.sync="createGroupErrorMaskVisible"
        width="20%">
      <div class="create-group-mask">
        <p style="display: block;text-align:center;">新建分组名称不能为空</p>
        <div style="text-align:center;margin-top: 20px;">
          <el-button type="primary" size="small" @click="createGroupErrorMaskVisible = false">知道了</el-button>
        </div>
      </div>
    </el-dialog>
    <!-- 分组名存在遮罩层 -->
    <el-dialog
        title="错误提示"
        :visible.sync="createGroupExistMaskVisible"
        width="20%">
      <div class="create-group-mask">
        <p style="display: block;text-align:center;">创建标签失败，该分组已经存在</p>
        <div style="text-align:center;margin-top: 20px;">
          <el-button type="primary" size="small" @click="createGroupExistMaskVisible = false">知道了</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  createGroup,
  getAllFollowList, getDefaultFollowListByGroupId,
  getFollowGroup,
  getFollowListByGroupId, removeGroup,
} from "@/api/follow";
import UserList from "@/pages/Homepage/Follow/UserList";

export default {
  name: "Follow",
  components: {UserList},
  data() {
    return {
      // 所有分组
      followGroup: {
        // 分组列表
        groupList: [],
        // 总关注人数
        count: 0
      },
      // 被选中分组下的被关注者
      followList: [],
      // 是否显示新建分组遮罩层
      createGroupMaskVisible: false,
      // 是否显示分组名不能为空遮罩层
      createGroupErrorMaskVisible: false,
      // 是否显示分组名已存在遮罩层
      createGroupExistMaskVisible: false,
      // 新建分组名
      newGroupName: '',
      // 最后一次被点击的分组的索引
      lastClickedIndex: '',
    }
  },
  computed: {
    // 访问的用户是否是主人
    isHost() {
      return this.$route.params.uid === this.$store.state.user.userInfo.uid
    },
    // 计算默认关注分组的人数
    defaultFollowCount() {
      return this.followGroup.count - this.followGroup.groupList.reduce((accumulator, item) => accumulator + item.other.fanCount, 0)
    }
  },
  methods: {
    // 获取关注分组列表
    getFollowGroup() {
      getFollowGroup(this.$route.params.uid).then(res => {
        this.followGroup = res.data
      })
    },
    // 创建关注分组
    createGroup() {
      // 组名是否为空
      if (!this.newGroupName) {
        this.createGroupErrorMaskVisible = true
        return
      }
      // 组名是否存在
      if (this.followGroup.groupList.some(item => item.name === this.newGroupName)
          ||this.newGroupName === '默认分组'
          ||this.newGroupName === '全部关注') {
        this.createGroupExistMaskVisible = true
        return;
      }
      createGroup(this.newGroupName, this.$route.params.uid).then(res => {
        this.$message.success(res.data)
        // 以下为刷新页面
        // location.reload()
        this.$router.push({name: 'overview', params:{username:this.$route.params.username}})
        // this.$router.push({name: 'overflow', params:{username:this.$route.params.username}}) 不存在的name貌似也可以
        this.$router.push({name: 'follow', params:{username:this.$route.params.username}})
      })
    },
    // 获取全部关注
    getAllFollowList() {
      this.lastClickedIndex = -1
      getAllFollowList(this.$route.params.uid).then(res => {
        this.followList = res.data
      })
    },
    // 获取默认关注
    getDefaultFollowListByGroupId() {
      this.lastClickedIndex = -2
      getDefaultFollowListByGroupId(this.$route.params.uid).then(res => {
        this.followList = res.data
      })
    },
    // 获取某个分组下的关注
    getFollowListByGroupId(groupId, index) {
      this.lastClickedIndex = index
      getFollowListByGroupId(groupId).then(res => {
        this.followList = res.data
      })
    },
    // 删除分组
    removeGroup(id) {
      removeGroup(id).then(res => {
        this.$message.success(res.data)
        this.getFollowGroup()
      })
    }
  },
  watch: {
    // 监听最后一次点击的分组的index，其中全部关注=-1，默认分组=-2
    lastClickedIndex: {
      handler(newVal, oldVal) {
        if (oldVal >= 0 && newVal < 0) {
          // 添加当前点击的div的active样式
          this.$refs['li' + newVal].classList.add('active')
        }
        if (oldVal < 0 && newVal >= 0) {
          // 取消上一个div的active样式
          this.$refs['li' + oldVal].classList.remove('active')
        }
        if (oldVal < 0 && newVal < 0) {
          this.$refs['li' + newVal].classList.add('active')
          this.$refs['li' + oldVal].classList.remove('active')
        }
      }
    }
  },
  created() {
    this.getFollowGroup()
    this.getAllFollowList()
    // 触发监听器，添加激活样式
    this.lastClickedIndex = -1
  },
  mounted() {
    // 刷新分组
    this.$bus.on('refreshGroup', () => {
      this.getFollowGroup()
    })
  },
  beforeDestroy() {
    this.$bus.off('refreshGroup')
  }
}
</script>

<style scoped>
a {
  text-decoration: none;
}
i {
  color: var(--homepage_font_color);
}
li {
  list-style: none;
}
.follow {
  width: 100%;
  display: flex;
  color: var(--homepage_font_color);
}
.sidebar {
  max-height: 540px;
  overflow-y: auto;
  width: 210px;
  border-right: 1px solid var(--homepage_font_color);
}
/*滚动条整体*/
.sidebar::-webkit-scrollbar {
  width: 8px;
}
/*滚动条中的滑块*/
.sidebar::-webkit-scrollbar-thumb {
  border-radius: 999px;
  background: var(--homepage_font_color);
}
/*滚动条外层轨道*/
.sidebar::-webkit-scrollbar-track {
  border-radius: 0;
  background: rgba(0,0,0,0.1);
}
.folder-item {
  padding: 12px 18px;
  color: var(--homepage_font_color);
  display: flex;
  align-items: center;
  transition: .7s;
}
.folder-item.active {
  color: var(--homepage_bgc);
  background-color: white;
  border-radius: 5px;
  font-weight: bold;
  font-size: 12px;
}
.folder-item i {
  color: inherit;
}
.folder-item a{
  margin-left: 8px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: inherit;
  flex: 1;
}
.folder-item-number {
  width: 8px;
  margin-left: 8px;
  font-size: 12px;
  display: flex;
  justify-content: center;
}
.more-icon {
  display: none;
  cursor: pointer;
}
.folder-item-icon:hover .more-icon {
  display: inline;
}
.folder-item-icon:hover .fan-count {
  display: none;
}
.list {
  flex: 1;
  overflow: hidden;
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
.operation-popover-table tr:not(:last-child)  {
  border-bottom: 1px solid var(--homepage_font_color);
}
.operation-popover-table tr:hover{
  background-color: rgba(0, 0, 0, .08);
}

</style>