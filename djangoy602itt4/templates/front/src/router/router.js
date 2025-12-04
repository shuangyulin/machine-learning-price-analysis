import VueRouter from 'vue-router'
//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import Storeup from '../pages/storeup/list'
import News from '../pages/news/news-list'
import NewsDetail from '../pages/news/news-detail'
import payList from '../pages/pay'

import yonghuList from '../pages/yonghu/list'
import yonghuDetail from '../pages/yonghu/detail'
import yonghuAdd from '../pages/yonghu/add'
import vegetableinfoList from '../pages/vegetableinfo/list'
import vegetableinfoDetail from '../pages/vegetableinfo/detail'
import vegetableinfoAdd from '../pages/vegetableinfo/add'
import cnhnbList from '../pages/cnhnb/list'
import cnhnbDetail from '../pages/cnhnb/detail'
import cnhnbAdd from '../pages/cnhnb/add'
import waterproductinfoList from '../pages/waterproductinfo/list'
import waterproductinfoDetail from '../pages/waterproductinfo/detail'
import waterproductinfoAdd from '../pages/waterproductinfo/add'
import vegetableinfoforecastList from '../pages/vegetableinfoforecast/list'
import vegetableinfoforecastDetail from '../pages/vegetableinfoforecast/detail'
import vegetableinfoforecastAdd from '../pages/vegetableinfoforecast/add'
import newstypeList from '../pages/newstype/list'
import newstypeDetail from '../pages/newstype/detail'
import newstypeAdd from '../pages/newstype/add'
import aboutusList from '../pages/aboutus/list'
import aboutusDetail from '../pages/aboutus/detail'
import aboutusAdd from '../pages/aboutus/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
	routes:[
		{
      path: '/',
      redirect: '/index/home'
    },
		{
			path: '/index',
			component: Index,
			children:[
				{
					path: 'home',
					component: Home
				},
				{
					path: 'center',
					component: Center,
				},
				{
					path: 'pay',
					component: payList,
				},
				{
					path: 'storeup',
					component: Storeup
				},
				{
					path: 'news',
					component: News
				},
				{
					path: 'newsDetail',
					component: NewsDetail
				},
				{
					path: 'yonghu',
					component: yonghuList
				},
				{
					path: 'yonghuDetail',
					component: yonghuDetail
				},
				{
					path: 'yonghuAdd',
					component: yonghuAdd
				},
				{
					path: 'vegetableinfo',
					component: vegetableinfoList
				},
				{
					path: 'vegetableinfoDetail',
					component: vegetableinfoDetail
				},
				{
					path: 'vegetableinfoAdd',
					component: vegetableinfoAdd
				},
				{
					path: 'cnhnb',
					component: cnhnbList
				},
				{
					path: 'cnhnbDetail',
					component: cnhnbDetail
				},
				{
					path: 'cnhnbAdd',
					component: cnhnbAdd
				},
				{
					path: 'waterproductinfo',
					component: waterproductinfoList
				},
				{
					path: 'waterproductinfoDetail',
					component: waterproductinfoDetail
				},
				{
					path: 'waterproductinfoAdd',
					component: waterproductinfoAdd
				},
				{
					path: 'vegetableinfoforecast',
					component: vegetableinfoforecastList
				},
				{
					path: 'vegetableinfoforecastDetail',
					component: vegetableinfoforecastDetail
				},
				{
					path: 'vegetableinfoforecastAdd',
					component: vegetableinfoforecastAdd
				},
				{
					path: 'newstype',
					component: newstypeList
				},
				{
					path: 'newstypeDetail',
					component: newstypeDetail
				},
				{
					path: 'newstypeAdd',
					component: newstypeAdd
				},
				{
					path: 'aboutus',
					component: aboutusList
				},
				{
					path: 'aboutusDetail',
					component: aboutusDetail
				},
				{
					path: 'aboutusAdd',
					component: aboutusAdd
				},
			]
		},
		{
			path: '/login',
			component: Login
		},
		{
			path: '/register',
			component: Register
		},
	]
})
