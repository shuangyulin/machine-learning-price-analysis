<template>
	<div class="add-update-preview">
		<el-form
			class="add-update-form"
			ref="ruleForm"
			:model="ruleForm"
			:rules="rules"
			label-width="120px"
			>
			<el-form-item class="add-item" label="产地" prop="origin">
				<el-input v-model="ruleForm.origin" 
					placeholder="产地" clearable :disabled=" false  ||ro.origin"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="商品图片" v-if="type!='cross' || (type=='cross' && !ro.img)" prop="img">
				<file-upload
					tip="点击上传商品图片"
					action="file/upload"
					:limit="3"
					:multiple="true"
					:fileUrls="ruleForm.img?ruleForm.img:''"
					@change="imgUploadChange"
					></file-upload>
			</el-form-item>
			<el-form-item class="add-item" v-else label="商品图片" prop="img">
				<img v-if="ruleForm.img.substring(0,4)=='http'" class="upload-img" v-bind:key="index" :src="ruleForm.img.split(',')[0]">
				<img v-else class="upload-img" v-bind:key="index" v-for="(item,index) in ruleForm.img.split(',')" :src="baseUrl+item">
			</el-form-item>
			<el-form-item class="add-item" label="价格1" prop="price">
				<el-input-number v-model="ruleForm.price" placeholder="价格1" :disabled=" false ||ro.price"></el-input-number>
			</el-form-item>
			<el-form-item class="add-item" label="商家" prop="store">
				<el-input v-model="ruleForm.store" 
					placeholder="商家" clearable :disabled=" false  ||ro.store"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="商家链接" prop="storelink">
				<el-input v-model="ruleForm.storelink" 
					placeholder="商家链接" clearable :disabled=" false  ||ro.storelink"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="价格2" prop="price2">
				<el-input-number v-model="ruleForm.price2" placeholder="价格2" :disabled=" false ||ro.price2"></el-input-number>
			</el-form-item>
			<el-form-item class="add-item" label="起批量" prop="batch">
				<el-input v-model.number="ruleForm.batch" 
					placeholder="起批量" clearable :disabled=" false  ||ro.batch"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="发货地址" prop="address">
				<el-input v-model="ruleForm.address" 
					placeholder="发货地址" clearable :disabled=" false  ||ro.address"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="询价次数" prop="consultation">
				<el-input v-model.number="ruleForm.consultation" 
					placeholder="询价次数" clearable :disabled=" false  ||ro.consultation"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="成交次数" prop="trading">
				<el-input v-model.number="ruleForm.trading" 
					placeholder="成交次数" clearable :disabled=" false  ||ro.trading"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="评价次数" prop="evaluation">
				<el-input v-model.number="ruleForm.evaluation" 
					placeholder="评价次数" clearable :disabled=" false  ||ro.evaluation"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="品种名" prop="variety">
				<el-input v-model="ruleForm.variety" 
					placeholder="品种名" clearable :disabled=" false  ||ro.variety"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="商品链接" prop="url">
				<el-input
					type="textarea"
					:rows="8"
					placeholder="商品链接"
					v-model="ruleForm.url">
					</el-input>
			</el-form-item>
			<el-form-item class="add-item" label="商品标题" prop="title">
				<el-input
					type="textarea"
					:rows="8"
					placeholder="商品标题"
					v-model="ruleForm.title">
					</el-input>
			</el-form-item>

			<el-form-item class="add-btn-item">
				<el-button class="submitBtn"  type="primary" @click="onSubmit">
					<span class="icon iconfont icon-kaitongfuwu"></span>
					<span class="text">提交</span>
				</el-button>
				<el-button class="closeBtn" @click="back()">
					<span class="icon iconfont icon-shanchu1"></span>
					<span class="text">取消</span>
				</el-button>
			</el-form-item>
		</el-form>
	</div>
</template>

<script>
	export default {
		data() {
			return {
				id: '',
				baseUrl: '',
				ro:{
					url : false,
					title : false,
					origin : false,
					img : false,
					price : false,
					store : false,
					storelink : false,
					price2 : false,
					batch : false,
					address : false,
					consultation : false,
					trading : false,
					evaluation : false,
					variety : false,
				},
				type: '',
				userTableName: localStorage.getItem('UserTableName'),
				ruleForm: {
					url: '',
					title: '',
					origin: '',
					img: '',
					price: '',
					store: '',
					storelink: '',
					price2: '',
					batch: '',
					address: '',
					consultation: '',
					trading: '',
					evaluation: '',
					variety: '',
				},


				rules: {
					url: [
						{ validator: this.$validate.isURL, trigger: 'blur' },
					],
					title: [
					],
					origin: [
					],
					img: [
					],
					price: [
						{ validator: this.$validate.isNumber, trigger: 'blur' },
					],
					store: [
					],
					storelink: [
					],
					price2: [
						{ validator: this.$validate.isNumber, trigger: 'blur' },
					],
					batch: [
						{ validator: this.$validate.isIntNumer, trigger: 'blur' },
					],
					address: [
					],
					consultation: [
						{ validator: this.$validate.isIntNumer, trigger: 'blur' },
					],
					trading: [
						{ validator: this.$validate.isIntNumer, trigger: 'blur' },
					],
					evaluation: [
						{ validator: this.$validate.isIntNumer, trigger: 'blur' },
					],
					variety: [
					],
				},
				centerType: false,
			};
		},
		computed: {



		},
		components: {
		},
		created() {
			if(this.$route.query.centerType){
				this.centerType = true
			}
			//this.bg();
			let type = this.$route.query.type ? this.$route.query.type : '';
			this.init(type);
			this.baseUrl = this.$config.baseUrl;
		},
		methods: {
			getMakeZero(s) {
				return s < 10 ? '0' + s : s;
			},
			// 下载
			download(file){
				window.open(`${file}`)
			},
			// 初始化
			init(type) {
				this.type = type;
				if(type=='cross'){
					var obj = JSON.parse(localStorage.getItem('crossObj'));
					for (var o in obj){
						if(o=='url'){
							this.ruleForm.url = obj[o];
							this.ro.url = true;
							continue;
						}
						if(o=='title'){
							this.ruleForm.title = obj[o];
							this.ro.title = true;
							continue;
						}
						if(o=='origin'){
							this.ruleForm.origin = obj[o];
							this.ro.origin = true;
							continue;
						}
						if(o=='img'){
							this.ruleForm.img = obj[o].split(",")[0];
							this.ro.img = true;
							continue;
						}
						if(o=='price'){
							this.ruleForm.price = obj[o];
							this.ro.price = true;
							continue;
						}
						if(o=='store'){
							this.ruleForm.store = obj[o];
							this.ro.store = true;
							continue;
						}
						if(o=='storelink'){
							this.ruleForm.storelink = obj[o];
							this.ro.storelink = true;
							continue;
						}
						if(o=='price2'){
							this.ruleForm.price2 = obj[o];
							this.ro.price2 = true;
							continue;
						}
						if(o=='batch'){
							this.ruleForm.batch = obj[o];
							this.ro.batch = true;
							continue;
						}
						if(o=='address'){
							this.ruleForm.address = obj[o];
							this.ro.address = true;
							continue;
						}
						if(o=='consultation'){
							this.ruleForm.consultation = obj[o];
							this.ro.consultation = true;
							continue;
						}
						if(o=='trading'){
							this.ruleForm.trading = obj[o];
							this.ro.trading = true;
							continue;
						}
						if(o=='evaluation'){
							this.ruleForm.evaluation = obj[o];
							this.ro.evaluation = true;
							continue;
						}
						if(o=='variety'){
							this.ruleForm.variety = obj[o];
							this.ro.variety = true;
							continue;
						}
					}
				}else if(type=='edit'){
					this.info()
				}
				// 获取用户信息
				this.$http.get(this.userTableName + '/session', {emulateJSON: true}).then(res => {
					if (res.data.code == 0) {
						var json = res.data.data;
					}
				});

				if (localStorage.getItem('raffleType') && localStorage.getItem('raffleType') != null) {
					localStorage.removeItem('raffleType')
					setTimeout(() => {
						this.onSubmit()
					}, 300)
				}
			},

			// 多级联动参数
			// 多级联动参数
			info() {
				this.$http.get(`cnhnb/detail/${this.$route.query.id}`, {emulateJSON: true}).then(res => {
					if (res.data.code == 0) {
						this.ruleForm = res.data.data;
					}
				});
			},
			// 提交
			async onSubmit() {
				await this.$refs["ruleForm"].validate(async valid => {
					if(valid) {
						if(this.type=='cross'){
							var statusColumnName = localStorage.getItem('statusColumnName');
							var statusColumnValue = localStorage.getItem('statusColumnValue');
							if(statusColumnName && statusColumnName!='') {
								var obj = JSON.parse(localStorage.getItem('crossObj'));
								if(!statusColumnName.startsWith("[")) {
									for (var o in obj){
										if(o==statusColumnName){
											obj[o] = statusColumnValue;
										}
									}
									var table = localStorage.getItem('crossTable');
									await this.$http.post(table+'/update', obj).then(res => {});
								}
							}
						}


						await this.$http.post(`cnhnb/${this.ruleForm.id?'update':this.centerType?'save':'add'}`, this.ruleForm).then(async res => {
							if (res.data.code == 0) {
								this.$message({
									message: '操作成功',
									type: 'success',
									duration: 1500,
									onClose: () => {
										this.$router.go(-1);
										
									}
								});
							} else {
								this.$message({
									message: res.data.msg,
									type: 'error',
									duration: 1500
								});
							}
						});
					}
				});
			},
			// 获取uuid
			getUUID () {
				return new Date().getTime();
			},
			// 返回
			back() {
				this.$router.go(-1);
			},
			imgUploadChange(fileUrls) {
				this.ruleForm.img = fileUrls.replace(new RegExp(this.$config.baseUrl,"g"),"");
			},
		}
	};
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	.add-update-preview {
		padding: 20px;
		margin: 10px auto;
		max-width: 1200px;
		background: none;
		width: 100%;
		position: relative;
		.add-update-form {
			padding: 20px;
			background: #F2F2E8;
			display: flex;
			gap: 20px;
			width: 100%;
			position: relative;
			flex-wrap: wrap;
			.add-item.el-form-item {
				padding: 10px;
				margin: 0 0 10px;
				background: none;
				width: calc(50% - 10px);
				/deep/ .el-form-item__label {
					padding: 0 10px 0 0;
					color: #666;
					font-weight: 500;
					width: 120px;
					font-size: 14px;
					line-height: 40px;
					text-align: right;
				}
				/deep/ .el-form-item__content {
					margin-left: 120px;
				}
				.el-input {
					width: 100%;
				}
				.el-input /deep/ .el-input__inner {
					border: 0;
					border-radius: 4px;
					padding: 0 12px;
					box-shadow: 0 0 6px rgba(64, 158, 255, .5);
					outline: none;
					color: #000;
					width: 100%;
					font-size: 14px;
					height: 40px;
				}
				.el-input /deep/ .el-input__inner[readonly="readonly"] {
					border: 0;
					cursor: not-allowed;
					border-radius: 4px;
					padding: 0 12px;
					box-shadow: 0 0 6px rgba(85, 85, 127, 0.5);
					outline: none;
					color: rgba(85, 85, 127, 1.0);
					width: 400px;
					font-size: 14px;
					height: 40px;
				}
				.el-input-number /deep/ .el-input__inner {
					text-align: left;
					border: 0;
					border-radius: 4px;
					padding: 0 12px;
					box-shadow: 0 0 6px rgba(64, 158, 255, .5);
					outline: none;
					color: #000;
					width: 100%;
					font-size: 14px;
					height: 40px;
				}
				.el-input-number /deep/ .is-disabled .el-input__inner {
					text-align: left;
					border: 0;
					cursor: not-allowed;
					border-radius: 4px;
					padding: 0 12px;
					box-shadow: 0 0 6px rgba(85, 85, 127, 0.5);
					outline: none;
					color: rgba(85, 85, 127, 1.0);
					width: 400px;
					font-size: 14px;
					height: 40px;
				}
				.el-input-number /deep/ .el-input-number__decrease {
					display: none;
				}
				.el-input-number /deep/ .el-input-number__increase {
					display: none;
				}
				.el-select {
					width: 100%;
				}
				.el-select /deep/ .el-input__inner {
					border: 0;
					border-radius: 4px;
					padding: 0 10px;
					box-shadow: 0 0 6px rgba(64, 158, 255, .5);
					outline: none;
					color: #000;
					width: 100%;
					font-size: 14px;
					height: 40px;
				}
				.el-select /deep/ .is-disabled .el-input__inner {
					border: 0;
					cursor: not-allowed;
					border-radius: 4px;
					padding: 0 10px;
					box-shadow: 0 0 6px rgba(85, 85, 127, 0.5);
					outline: none;
					color: rgba(85, 85, 127, 1.0);
					background: #eee;
					width: 100%;
					font-size: 14px;
					height: 40px;
				}
				.el-date-editor {
					width: 100%;
				}
				.el-date-editor /deep/ .el-input__inner {
					border: 0;
					border-radius: 4px;
					padding: 0 10px 0 30px;
					box-shadow: 0 0 6px rgba(64, 158, 255, .5);
					outline: none;
					color: #000;
					width: 100%;
					font-size: 14px;
					height: 40px;
				}
				.el-date-editor /deep/ .el-input__inner[readonly="readonly"] {
					border: 0;
					cursor: not-allowed;
					border-radius: 4px;
					padding: 0 10px 0 30px;
					box-shadow: 0 0 6px rgba(85, 85, 127, 0.5);
					outline: none;
					color: rgba(85, 85, 127, 1.0);
					background: #eee;
					width: 100%;
					font-size: 14px;
					height: 40px;
				}
				/deep/ .el-upload--picture-card {
					background: transparent;
					border: 0;
					border-radius: 0;
					width: auto;
					height: auto;
					line-height: initial;
					vertical-align: middle;
				}
				/deep/ .upload .upload-img {
					border: 1px dashed rgba(64, 158, 255, 1);
					cursor: pointer;
					border-radius: 6px;
					color: rgba(64, 158, 255, 1);
					width: 80px;
					font-size: 32px;
					line-height: 80px;
					text-align: center;
					height: 80px;
				}
				/deep/ .el-upload-list .el-upload-list__item {
					border: 1px dashed rgba(64, 158, 255, 1);
					cursor: pointer;
					border-radius: 6px;
					color: rgba(64, 158, 255, 1);
					width: 80px;
					font-size: 32px;
					line-height: 80px;
					text-align: center;
					height: 80px;
					font-size: 14px;
					line-height: 1.8;
				}
				/deep/ .el-upload .el-icon-plus {
					border: 1px dashed rgba(64, 158, 255, 1);
					cursor: pointer;
					border-radius: 6px;
					color: rgba(64, 158, 255, 1);
					width: 80px;
					font-size: 32px;
					line-height: 80px;
					text-align: center;
					height: 80px;
				}
				/deep/ .el-upload__tip {
					color: #838fa1;
				}
				.el-textarea /deep/ .el-textarea__inner {
					border: 0;
					border-radius: 4px;
					padding: 12px;
					box-shadow: 0 0 6px rgba(64, 158, 255, .5);
					outline: none;
					color: #000;
					width: 100%;
					font-size: 14px;
					height: 120px;
				}
				.el-textarea /deep/ .el-textarea__inner[readonly="readonly"] {
					border: 0;
					cursor: not-allowed;
					border-radius: 4px;
					padding: 12px;
					box-shadow: 0 0 6px rgba(85, 85, 127, 0.5);
					outline: none;
					color: #000;
					width: 100%;
					font-size: 14px;
					height: 120px;
				}
				/deep/ .el-input__inner::placeholder {
					color: #123;
					font-size: 16px;
				}
				/deep/ textarea::placeholder {
					color: #123;
					font-size: 16px;
				}
				.editor {
					background-color: #fff;
					border-radius: 0;
					padding: 0;
					box-shadow: 0 0 6px rgba(75,223,201,.5);
					margin: 0;
					width: 100%;
					border-color: #ccc;
					border-width: 0;
					border-style: solid;
					height: auto;
				}
				.upload-img {
					width: 150px;
					height: 150px;
				}
				.viewBtn {
					border: 0;
					cursor: pointer;
					padding: 0 10px;
					margin: 0;
					color: #fff;
					display: inline-block;
					font-size: 14px;
					line-height: 30px;
					border-radius: 4px;
					outline: none;
					background: #56857A;
					width: auto;
					height: 30px;
				}
				.viewBtn:hover {
					color: #666;
					background: rgba(64, 158, 255, .5);
				}
				.unviewBtn {
					border: 0;
					cursor: pointer;
					padding: 0 10px;
					margin: 0;
					color: #fff;
					display: inline-block;
					font-size: 14px;
					line-height: 30px;
					border-radius: 4px;
					outline: none;
					background: rgba(85, 85, 127, 1.0);
					width: auto;
					height: 30px;
				}
				.unviewBtn:hover {
					color: #666;
					background: rgba(85, 85, 127, .5);
				}
			}
			.add-btn-item {
				padding: 0;
				margin: 0;
				.submitBtn {
					border: 0;
					cursor: pointer;
					border-radius: 4px;
					padding: 0 15px;
					margin: 0 20px 0 0;
					outline: none;
					background: #56857A;
					display: inline-block;
					width: auto;
					font-size: 14px;
					line-height: 40px;
					height: 40px;
					.icon {
						color: rgba(255, 255, 255, 1);
					}
					.text {
						color: rgba(255, 255, 255, 1);
					}
				}
				.submitBtn:hover {
					background: rgba(64, 158, 255, .5);
					.icon {
						color: #000;
					}
					.text {
						color: #000;
					}
				}
				.closeBtn {
					border: none;
					cursor: pointer;
					border-radius: 4px;
					padding: 0 15px;
					margin: 0 20px 0 0;
					outline: none;
					background: #565656;
					display: inline-block;
					width: auto;
					font-size: 14px;
					line-height: 40px;
					height: 40px;
					.icon {
						color: #fff;
					}
					.text {
						color: #fff;
					}
				}
				.closeBtn:hover {
					color: rgba(64, 158, 255, .5);
					border-color: rgba(64, 158, 255, .5);
					.icon {
						color: rgba(64, 158, 255, 0.5);
					}
					.text {
						color: rgba(64, 158, 255, 0.5);
					}
				}
			}
		}
	}
	.el-date-editor.el-input {
		width: auto;
	}
</style>
