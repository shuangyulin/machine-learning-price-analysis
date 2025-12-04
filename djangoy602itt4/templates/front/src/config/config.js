export default {
	baseUrl: 'http://localhost:8080/djangoy602itt4/',
	name: '/djangoy602itt4',
	indexNav: [
// frontMenu com.jlwl.entity.Menu@6a6a0ebe
		{
			name: '蔬菜信息',
			url: '/index/vegetableinfo',
		},
// frontMenu com.jlwl.entity.Menu@11bfa850
		{
			name: '惠农网',
			url: '/index/cnhnb',
		},
// frontMenu com.jlwl.entity.Menu@743ba0f2
		{
			name: '水产品信息',
			url: '/index/waterproductinfo',
		},
		{
			name: '资讯新闻',
			url: '/index/news'
		},
	],
	cateList: [
		{
			name: '资讯新闻',
			refTable: 'newstype',
			refColumn: 'typename',
		},
	]
}
