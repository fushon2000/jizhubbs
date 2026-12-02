import request from "@/utils/request";

export function getHomeMusicList() {
    return request({
        url: '/oss/music/getList',
        method: 'get',
    })
}