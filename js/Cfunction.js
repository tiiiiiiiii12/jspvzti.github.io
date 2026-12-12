var $User = function() {
	var b = navigator.platform,
	rose = prompt('请输入您的名字'),
	i = navigator.userAgent,
	f = (b == "Win32" || b == "Windows"),
	g = (b == "Mac68K" || b == "MacPPC" || b == "Macintosh"),
	d = (b == "X11" && !f && !g),
	h = f || g || d,
	a = "tiiiiiiiii12.github.io/jspvzti.github.io",
	c = !!(window.attachEvent && !window.opera),
	e = c && !window.XMLHttpRequest,
	j = location.protocol.toLowerCase() == "http:" ? 1 : 0;
	$Random = j ? "#": "?";
	innerText = c ? function(l,k,t){
if(t){
oSym.addTask(2,function(u,k){
l.innerText = (u?l.innerText+k.charAt(u):k.charAt(u));
u++< k.split("").length&&oSym.addTask(2,arguments.callee,[u,k])
},[0,k]);
	}else{
		l.innerText = k
	}
}: function(l,k,t) {
	if(t){
oSym.addTask(1,function(u,k){
l.textContent = (u?l.textContent+k.charAt(u):k.charAt(u));
u++< k.split("").length&&oSym.addTask(1,arguments.callee,[u,k])
},[0,k]);
	}else{
		l.textContent = k
	}
};
	e ? (document.execCommand("BackgroundImageCache", false, true), ShadowPNG = "images/interface/plantshadow8.gif") : ShadowPNG = "images/interface/plantshadow32.png";
	return {
		Browser: {
			IE: c,
			IE6: e,
			IE9: c && i.indexOf("MSIE 9.0") > 0,
			Opera: !!window.opera,
			WebKit: i.indexOf("AppleWebKit/") > -1,
			Gecko: i.indexOf("Gecko") > -1 && i.indexOf("KHTML") == -1
		},
		Server: {
			List: [["1号(电信)", "http://pvz1.jspvz.com/", "NaN"], ["2号(联通)", "http://pvz2.jspvz.com/", "NaN"]],
			SpeedURL: "",
			DataURL: "",
			SpeedInx: 0,
			DataInx: 0,
			ErrNum: 0
		},
		HTML5: function() {
			return ( !! (document.createElement("canvas").getContext))
		} (),
		System: {
			Win: f,
			Mac: g,
			Unix: d
		},
		Client: {
			PC: h,
			Mobile: !h
		},
		HTTP: j,
		AuthorWebsite: a,
		isAuthorWebsite: true,
		Visitor: {
			UserName: rose,
			UserAuthority: 0,
			Progress: 1,
			SelectServerT: 0,
			NowStep: 1,
			TimeStep: 10,
			SaveLvl: 1,
			SaveLvlCallBack: null
		}
	}
} (),
oSym = {
	Init: function(b, a) {
		this.Now = 0;
		this.Timer = this.execTask = null;
		this.TQ = [{
			T: 0,
			f: b,
			ar: a || []
		}];
		this.NowStep = 1;
		this.TimeStep = 10;
		this.Version = Math.random();
		this.Start()
	},
	Clear: function() {
		this.TQ.length = 0
	},
	Start: function() {
		var selfVer = this["Version"];

		if (this.Timer == null) { 
			(function() {
				var a = oSym;

				if (selfVer != a["Version"]) return;

				try {
					a.Now += a.NowStep
				} catch(b) {
					alert("超时退出游戏");
					location.reload()
				}
				a.Timer = setTimeout(arguments.callee, a.TimeStep)
			})(); 

			(function() {
				var d = oSym, a = d.TQ, c = a.length, b, e;

				if (selfVer != d["Version"]) return;

				while (c--) {
					if (d.Now >= (b = a[c]).T) {
						try { (e = b.f).apply(e, b.ar); } catch (Reason) { console.error(Reason); };
						d.removeTask(c);
					}
				}
				d.execTask = setTimeout(arguments.callee, d.TimeStep)
			})()
		}
	},
	Stop: function() {
		clearTimeout(oSym.Timer);
		clearTimeout(oSym.execTask);
		oSym.Timer = null;
		oSym.execTask = null
	},
	addTask: function(b, c, a) {
		var d = this.TQ;
		d[d.length] = {
			T: this.Now + b,
			f: c,
			ar: a
		};
		return this
	},
	removeTask: function(a) {
		this.TQ.splice(a, 1);
		return this
	}
},
oS = {
	W: 880,
	H: 600,
	C: 9,
	LawnMowerX: 70,
	Lvl: 0,
	plusZombie:1,
	MaxSunNum: 114514,
	GlobalVariables: {},
	LvlVariables: {},
	SelfVariables: [],
	LvlClearFunc: null,
	Init: function(e, g, b, d) {
		var c, a = window;
		e.LoadMusic ? (PlayMusic(e.LoadMusic), NewAudio({
			source: "Look up at the Sky",
			loop: true
		})) : PlayMusic(e.LoadMusic = "Look up at the Sky");
		NewAudio({
			source: "groan2"
		});
		if (b != d) {
			for (c in b) {
				a[c] != d ? (this.GlobalVariables[c] = a[c], a[c] = b[c]) : this.LvlVariables[c] = a[c] = b[c]
			}
		}
		ArCard = [];
		ArPCard = [];
		ArSun = [];
		$Pn = [];
		$Z = [];
		$P = [];
		EDAll = $("dAll");
		EDPZ = $("dPZ");
		EDAlloffsetLeft = EDAll.offsetLeft;
		EDNewAll = EDAll.cloneNode(true);
		EDNewFlagMeter = $("dFlagMeter").cloneNode(true);
		ESSunNum = $("sSunNum");
		this.AudioArr = [];
		this.MustAllReady = true;
		this.LoadAccess = null;
		this.InitLawnMower = null;
		this.StartGame = null;
		this.ChoseCard = this.MPID = "";
		this.PicNum = this.AccessNum = this.MCID = this.Chose = 0;
		this.Monitor = null;
		this.UserDefinedFlagFunc = null;
		this.SunNum = d;
		this.BrainsNum = d;
		this.HaveFog = 0;
		this.MaxSunNum = 114514;
		for (c in e) {
			this.SelfVariables.push(c);
			this[c] = e[c]
		}
		$User.isAuthorWebsite && oS.LevelEName != 0 && (ClearChild($("JSPVZAjax")), NewEle("JSPVZAjax", "script", 0, {
			src: $User.Server.DataURL + "asp/SaveUserPosition.asp?l=" + escape(oS.LevelName),
			type: "text/javascript"
		},
		document.body)); ! this.PicArr && (this.PicArr = []); ! this.PName && (this.PName = []); ! this.ZName && (this.ZName = []); ! this.backgroundImage && (this.backgroundImage = "images/interface/background1.jpg"); ! this.LF && (this.LF = [0, 1, 1, 1, 1, 1]); ! this.ZF && (this.ZF = this.LF); ! this.LargeWaveFlag && (this.LargeWaveFlag = {}); ! this.StartGameMusic && (this.StartGameMusic = "UraniwaNi");
		this.ArCard = this.CardKind == d ? e.PName: e.ZName;
		this.SunNum == d && (this.SunNum =200);
		this.CanSelectCard == d && (this.CanSelectCard = 1);
		this.DKind == d && (this.DKind = 1);
		this.StaticCard == d && (this.StaticCard = 1);
		this.ShowScroll == d && (this.ShowScroll = true);
		this.ProduceSun == d && (this.ProduceSun = true);
		this.Coord == d && (this.Coord = 1);
		oCoord[this.Coord]();
		oP.Init(g);
		oT.Init(this.R);
		oZ.Init(this.R);
		oGd.Init();
		this.LoadTips();
		this.LoadProgress()
	},
	LoadTips: function() {
		var b = NewEle("dTips", "div", "position:absolute;color:#fff;top:450px;width:100%;text-align:center;font-size:16px", "", EDAll),
		a = ["本游戏自带调速功能", "在下方“指令行”中输入P(Z)+AllVeteran/noVeteran/normalVeteran可以打开植物（僵尸）的全精英/无精英/正常精英模式","在下方“指令行”中输入HPlook可以查看僵尸血量，HPlooknone则隐藏","不会玩?那就看游戏中的“帮助”吧！[doge]","为什么无法注册用户和创建关卡？因为我没有服务器","初次玩的朋友,请从第一关开始玩起,自然会有教学功能教你一步一步玩下去","游戏毫无难度?在目前进度下,可以尝试着设置更高的出怪倍率","为啥这么卡?如果你是IE6-8的用户,请使用IE9,Chrome,Firefox,Opera等更好的浏览器!","这是用什么语言写的?javascript,一个简单而又神奇的语言,纯的,JS!"];b.innerHTML = '<span style="font-weight:bold">游戏小贴士:</span><span>' + a[Math.floor(Math.random() * a.length)] + "</span>"
	},
	LoadProgress: function(r, l, a, t, b) {
		SetVisible($("dFlagMeter"));
		SetHidden($("imgGQJC"));
		var p = oS,
		j = [],
		i = p.PicArr,
		k = p.PName,
		s = p.ZName,
		w = 0,
		u = GetX(11),
		g = oGd.$LF,
		c = oGd.$ZF,
		d = oS.R + 1,
		x = $("sFlagMeterTitleF"), 
		y = $("dFlagMeterTitle"), 
		z = $("dFlagMeter"), 
		e = p.LoadImage,
		h = p.CheckImg,
		f = p.InitPn,
		m,
		q;
		NewImg(0, "images/interface/brain.png", "", $Pn.oBrains = NewEle(0, "div", "position:absolute"));
		switch (p.Coord) {
		case 2:
			NewImg(0, "images/interface/PoolCleaner.png", "", $Pn.oPoolCleaner = NewEle(0, "div", "position:absolute"));
		case 1:
			NewImg(0, "images/interface/LawnCleaner.png", "", $Pn.oLawnCleaner = NewEle(0, "div", "position:absolute"));
			break
		}
		while (r--) {
			a = (l = k[r].prototype).PicArr.slice(0);
			Array.prototype.push.apply(i, a);
			if ($User.HTML5) {
				t = l.AudioArr;
				b = t.length;
				while (b--) {
					NewAudio({
						source: t[b]
					})
				}
			}
		}
		for (r in oS.LargeWaveFlag) {
			s[s.length] = oS.FlagZombie || oFlagZombie;
			break
		}
		r = s.length;
		while (r--) {
			Array.prototype.push.apply(i, (l = (q = s[r]).prototype).PicArr.slice(0));
			if ($User.HTML5) {
				t = l.AudioArr;
				b = t.length;
				while (b--) {
					NewAudio({
						source: t[b]
					})
				}
			}
			l.Init.call(q, u, l, c, d)
		}
		p.PicNum = w += i.length;
		r = i.length;
		z.style["pointer-events"] = "auto"; // 此配置对 IE 并不兼容，但为了提升体验还是加上了
		while (r--) {
			e(i[r], h)
		}
		r = j.length;
		oS.LoadAudio()
	},
	LoadAudio: $User.HTML5 ?
	function() {
		var b = oS.AudioArr,
		a = b.length;
		while (a--) {
			NewAudio({
				source: b[a]
			})
		}
	}: function() {},
	InitPn: function(a) {
		var b = $Pn[a[0]] = NewEle(0, "div", "position:absolute");
		NewImg(0, ShadowPNG, a[2], b);
		NewImg(0, a[1], "", b);
		oS.CheckImg()
	},
	LoadImage: $User.Browser.IE ?
	function(b, d, c) {
		var a = new Image();
		a.onreadystatechange = function() {
			a.readyState == "complete" && (a = null, d(c, 1))
		};
		a.onerror = function() {
			a.onreadystatechange = null;
			a.title = b;
			a = null;
			d(c, 0)
		};
		a.src = b
	}: function(b, d, c) {
		var a = new Image();
		a.src = b;
		a.complete ? (a = null, d(c, 1)) : (a.onload = function() {
			a.complete && (a = null, d(c, 1))
		},
		a.onerror = function() {
			a.title = b;
			d(c, 0)
		})
	},
	LoadScript: $User.Browser.IE ?
	function(f, c, e, a, d) {
		var b = NewEle(f, "script", 0, {
			type: "text/javascript"
		});
		b.onreadystatechange = function() { (b.readyState == "loaded" || b.readyState == "complete") && (b.onreadystatechange = null, e(d, 1))
		};
		b.onerror = function() {
			b.onreadystatechange = null;
			e(d, 0)
		};
		b.src = c;
		a.appendChild(b)
	}: function(f, c, e, a, d) {
		var b = NewEle(f, "script", 0, {
			type: "text/javascript"
		});
		b.onload = function() {
			e(d, 1)
		};
		b.onerror = function() {
			e(d, 0)
		};
		b.src = c;
		a.appendChild(b)
	},
	CheckImg: function(b, a) {
		var c = oS;
		if (c.AccessNum > c.PicNum || !c.MustAllReady) {
			return
		}
		b = 139 - c.AccessNum++*140 / c.PicNum - 11;
		$("imgFlagHead").style.left = b + "px";
		$("sFlagMeterTitleF").innerHTML = '<span style="font-family:Yahei Mono;color:#fff">LOADING...(' + c.AccessNum + "/" + c.PicNum + ")</span>";
		$("imgFlagMeterFull").style.clip = "rect(0,auto,21px," + (b + 11) + "px)";
		if (c.AccessNum == c.PicNum) {
			oS.Lvl == 0 && PlayAudio("groan2");
			if (c.MustAllReady) {
				$("sFlagMeterTitleF").innerHTML = '<span style="cursor:pointer;font-family:Yahei Mono;color:#fff">图片载入完毕！(<span id="ADTimer" style="cursor:pointer;color:#005"></span>)</span>';
				c.LoadReady(c)
			}
		}
	},
	LoadReady: function(f) {
		var c = $("dFlagMeterTitle");
		if (f.CenterContent) {
			var e = oS.Lvl;
			if (oS.MustAllReady && oS.DisplayAD) {
				var b = (oS.Lvl ? 1000 : 3000) - oSym.Now;
				if (b > 0) {
					oSym.addTask(b, arguments.callee, [f]); (function(g) {
						var h = $("ADTimer");
						h && ($("ADTimer").innerHTML = '<span style="text-decoration:underline;color:#ff0">倒计时' + g + "秒,跳过广告</span>"); --g && oSym.addTask(100, arguments.callee, [g])
					})(Math.ceil(b / 100));
					return
				}
			}
			oS.DisplayAD = false;
			$("dAdFlash").innerHTML = '<iframe name="fGGAdsense" marginwidth="1" marginheight="1" height="280" width="336" scrolling="no" border="0" frameborder="0" src="js/ggadsense.htm?' + Math.random() + '"></iframe><br><div style="font-family:arial,sans-serif;font-size:11px;position:absolute;left:300px;width:200px">Google提供的广告</div>';
			SetNone($("dAdFlash"), $("dAD2"))
		}
		SetNone($("dLvlLink"));
		ClearChild($("dTips"));
		oSym.NowStep = $User.Visitor.NowStep;
		oSym.TimeStep = $User.Visitor.TimeStep;
		c.onclick = null;
		c.title = null;
		c.style.cursor = "default";
		SetHidden($("dFlagMeterContent"), dFlagMeter);
		$("dFlagMeter").style.top = "545px";
		$("dFlagMeter").style["pointer-events"] = "none"; // 此配置对 IE 并不兼容，但为了提升体验还是加上了
		$("sFlagMeterTitleF").innerHTML = $("dFlagMeterTitleB").innerHTML = f.LevelName;
		$("imgFlagHead").style.left = "139px";
		$("imgFlagMeterFull").style.clip = "rect(0,auto,auto,157px)";
		delete f.PicArr;
		delete f.Coord;
		delete f.LF;
		delete f.ZF;
		var a = {
			background: "url(" + f.backgroundImage + ") no-repeat",
			visibility: "visible"
		}; ! f.ShowScroll && (a.left = "-115px");
		SetStyle($("tGround"), a);
		oS.backgroundImage=='images/interface/background4.jpg' && ($("tGround").innerHTML = oS.GifHTML);
		var d = function(h) {
			var i = oS,
			g = $User.Visitor;
			NewImg("imgGrowSoil", "images/interface/GrowSoil.gif", "visibility:hidden;z-index:50", EDAll);
			NewImg("imgGrowSpray", "images/interface/GrowSpray.gif", "visibility:hidden;z-index:50", EDAll);
			NewEle("dTitle", "div", 0, 0, $("dBody"));
			innerText(ESSunNum, i.SunNum);
			InitPCard();
			i.ShowScroll ? oSym.addTask(h == undefined ? 200 : h,
			function(j) {
				ClearChild(j);
				i.ScrollScreen()
			},
			[NewEle("DivTeach", "div", "line-height:50px", {
				innerHTML: (Math.floor(g.UserAuthority) == "255" ? '<span style="color:#0F0;font-weight:bold">&lt;' + g.UserName + "&gt;</span>": "&lt;" + g.UserName + "&gt;") + "的房子"
			},
			EDAll)]) : (SetVisible($("dMenu")), AutoSelectCard(), LetsGO())
		};
		f.LoadAccess ? f.LoadAccess(d) : d()
	},
	ScrollScreen: function() { (EDAll.scrollLeft += 25) < 500 ? oSym.addTask(2, arguments.callee, []) : (EDAll.scrollLeft = 500, DisplayZombie(), SetVisible($("dMenu")), oS.CanSelectCard ? SetVisible($("dTop"), $("dSelectCard"), $("dCardList")) : (AutoSelectCard(), oSym.addTask(200, oS.ScrollBack, [LetsGO])))
	},
	ScrollBack: function(a) {
		SetHidden($("dZombie"), $("dSelectCard"), $("dTitle"), $("dCardList"));
		$("tGround").style.left = "-115px";
		$("dZombie").innerHTML = ""; (function(c) {
			var b = EDAll.scrollLeft; (b -= 25) > 0 ? (EDAll.scrollLeft = b, oSym.addTask(2, arguments.callee, [c])) : (EDAll.scrollLeft = 0, c())
		})(a)
	}
},
oCoord = {
	1 : function() {
		oS.R = 5;
		ChosePlantX = function(a) {
			return Compare(GetC(a), 1, oS.C, GetX)
		};
		ChosePlantY = function(a) {
			return $SSml(a, [86, 181, 281, 386, 476], [[75, 0], [175, 1], [270, 2], [380, 3], [470, 4], [575, 5]])
		};
		GetC = function(a) {
			return $SSml(a, [ - 50, 100, 140, 220, 295, 379, 460, 540, 625, 695, 775, 855, 935], [ - 2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
		};
		GetR = function(a) {
			return $SSml(a, [86, 181, 281, 386, 476], [0, 1, 2, 3, 4, 5])
		};
		GetX = function(a) {
			return $SEql(a, {
				"-2": -50,
				"-1": 100,
				0 : 140,
				1 : 187,
				2 : 267,
				3 : 347,
				4 : 427,
				5 : 507,
				6 : 587,
				7 : 667,
				8 : 747,
				9 : 827,
				10 : 865,
				11 : 950
			})
		};
		GetY = function(a) {
			return $SEql(a, {
				0 : 75,
				1 : 175,
				2 : 270,
				3 : 380,
				4 : 470,
				5 : 575
			})
		};
		GetY1Y2 = function(a) {
			return $SEql(a, {
				0 : [0, 85],
				1 : [86, 180],
				2 : [181, 280],
				3 : [281, 385],
				4 : [386, 475],
				5 : [476, 600]
			})
		};
		GetX1X2 = function(a) {
			return $SEql(a, {
				"-2": [ - 100, -49],
				"-1": [ - 50, 99],
				0 : [100, 139],
				1 : [140, 219],
				2 : [220, 294],
				3 : [295, 378],
				4 : [379, 459],
				5 : [460, 539],
				6 : [540, 624],
				7 : [625, 694],
				8 : [695, 774],
				9 : [775, 854],
				10 : [855, 934],
				11 : [950, 1030]
			})
		}; ! oS.InitLawnMower && (oS.InitLawnMower = function() {
			var a = 6;
			while (--a) {
				CustomSpecial(oLawnCleaner, a, -1)
			}
		});
		oS.GifHTML = ""
	},
	2 : function() {
		oS.R = 6;
		ChosePlantX = function(a) {
			return Compare(GetC(a), 1, oS.C, GetX)
		};
		ChosePlantY = function(a) {
			return $SSml(a, [86, 171, 264, 368, 440, 532], [[75, 0], [161, 1], [254, 2], [358, 3], [430, 4], [524, 5], [593, 6]])
		};
		GetC = function(a) {
			return $SSml(a, [ - 50, 100, 140, 220, 295, 379, 460, 540, 625, 695, 775, 855, 935], [ - 2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
		};
		GetR = function(a) {
			return $SSml(a, [86, 171, 264, 368, 440, 532], [0, 1, 2, 3, 4, 5, 6])
		};
		GetX = function(a) {
			return $SEql(a, {
				"-2": -50,
				"-1": 100,
				0 : 140,
				1 : 187,
				2 : 267,
				3 : 347,
				4 : 427,
				5 : 507,
				6 : 587,
				7 : 667,
				8 : 747,
				9 : 827,
				10 : 865,
				11 : 950
			})
		};
		GetY = function(a) {
			return $SEql(a, {
				0 : 75,
				1 : 165,
				2 : 253,
				3 : 355,
				4 : 430,
				5 : 522,
				6 : 587
			})
		};
		GetY1Y2 = function(a) {
			return $SEql(a, {
				0 : [0, 85],
				1 : [86, 170],
				2 : [171, 263],
				3 : [264, 367],
				4 : [368, 439],
				5 : [440, 531],
				6 : [532, 600]
			})
		};
		GetX1X2 = function(a) {
			return $SEql(a, {
				"-2": [ - 100, -49],
				"-1": [ - 50, 99],
				0 : [100, 139],
				1 : [140, 219],
				2 : [220, 294],
				3 : [295, 378],
				4 : [379, 459],
				5 : [460, 539],
				6 : [540, 624],
				7 : [625, 694],
				8 : [695, 774],
				9 : [775, 854],
				10 : [855, 934],
				11 : [950, 1030]
			})
		}; ! oS.InitLawnMower && (oS.InitLawnMower = function() {
			CustomSpecial(oLawnCleaner, 1, -1);
			CustomSpecial(oLawnCleaner, 2, -1);
			CustomSpecial(oPoolCleaner, 3, -1);
			CustomSpecial(oPoolCleaner, 4, -1);
			CustomSpecial(oLawnCleaner, 5, -1);
			CustomSpecial(oLawnCleaner, 6, -1)
		});
		oS.GifHTML = '<img style="position:absolute;left:253px;top:278px" src="images/interface/background' + (oS.DKind ? 3 : 4) + '_2.gif">'; ! oS.DKind && oGd.MakeFog()
	}
},
oP = {
	Init: function(a) {
		var r = this;
		r.NumZombies = r.FlagZombies = 0;
		if (a) {
			var l;
			for (l in a) {
				r[l] = a[l]
			}
			if (a.AZ) {
				var k, b = {},
				g, c, q, p, d, m = [],
				h,
				e,
				n;
				r.ArZ = [];
				h = ((k = r.AZ).sort(function(i, f) {
					return i[2] - f[2]
				})).length;
				while (h--) {
					c = (n = k[h])[0];
					q = n[1];
					p = n[2];
					while (q--) {
						m.push([c, p])
					}
					if (d = n[3]) {
						e = d.length;
						while (e--) {
							b[g = d[e]] ? b[g].push(c) : b[g] = [c]
						}
					}
				}
				r.AZ = m;
				r.MustShowAtFlag = b
			}
		}
		a && a.FlagNum ? (r.FlagHeadStep = 140 / (a.FlagNum - 1), r.MonPrgs = function() {
			var u = oP,
			j, i = u.FlagZombies,
			s, t, f = $User.Visitor; ! --u.NumZombies && (i < u.FlagNum ? (u.ReadyFlag = ++i, oSym.addTask(500, u.FlagPrgs, [])) : (NewEle("DivA", "div", "position:absolute;width:900px;height:600px;background:#FFF;filter:alpha(opacity=0);opacity:0;z-index:255", 0, EDAll), u.FlagToEnd(), $User.isAuthorWebsite && $User.Visitor.UserName != "游客" && (ClearChild($("JSPVZAjax")), f.SaveLvl && NewEle("JSPVZAjax", "script", 0, {
				src: "asp/UserSave.asp?Lvl=" + (s = oS.LvlEName) + "&T=" + (oSym.Now - oS.StartTime),
				type: "text/javascript"
			},
			document.body)), f.SaveLvlCallBack && f.SaveLvlCallBack({
				UserName: f.UserName,
				SunNum: oS.SunNum,
				Lvl: s,
				T: oSym.Now - oS.StartTime
			}), !isNaN(Math.floor(s)) && ($User.Visitor.Progress = ++s)))
		}) : r.MonPrgs = function() {}; (!a || !a.FlagToEnd) && (r.FlagToEnd = function() {
			NewImg("imgSF", "images/interface/trophy.png", "left:417px;top:233px;z-index:256", EDAll, {
				onclick: function() {
					SelectModal(0);
					PlayAudio("winmusic");
					HiddenOptions();
					SetBlock($("dSurface"), $("iSurfaceBackground"));
					ShowNameDiv()
				}
			})
		})
	},
	AddZombiesFlag: function(d) {
		var g = oP,
		c = oS.LargeWaveFlag,
		e, b = g.FlagHeadStep,
		a = g.FlagNum;
		SetVisible($("imgGQJC"), $("dFlagMeterContent"));
		for (e in c) {
			Math.floor(e) < a ? SetStyle(c[e], {
				visibility: "visible",
				left: (150 - (e - 1) * b) + "px"
			}) : SetVisible(c[e])
		}
		PlayAudio("awooga");
		$User.HTML5 &&
		function() {
			oSym.addTask(2000,
			function() { [function() {
					PlayAudio(["groan1", "groan2"][Math.floor(Math.random() * 2)])
				},
				function() {
					PlayAudio(["groan3", "groan4"][Math.floor(Math.random() * 2)])
				},
				function() {
					PlayAudio(["groan5", "groan6"][Math.floor(Math.random() * 2)])
				},
				function() {
					PlayAudio("groan1");
					oSym.addTask(150,
					function() {
						PlayAudio("groan5")
					},
					[])
				},
				function() {
					PlayAudio("groan2");
					oSym.addTask(150,
					function() {
						PlayAudio("groan6")
					},
					[])
				}][Math.floor(Math.random() * 3)]();
				oSym.addTask(2000, arguments.callee, [])
			},
			[])
		} ();
		g.ReadyFlag = 1;
		g.FlagPrgs(d)
	},
	SelectFlagZombie: function(j, d) {
		j*=oS.plusZombie;
		var e = oP,
		m = e.ArZ,
		k = e.AZ,
		s = k.length,
		q, r, i = [],
		g = 0,
		n = oS.LargeWaveFlag[d],
		c = false,
		h = !n ? 150 : (PlayAudio("siren"), n.style.top = "5px", --j, i[g++] = oS.FlagZombie || oFlagZombie, 30),
		p,
		b,
		f = e.MustShowAtFlag,
		a;
		while (s--) {
			if ((r = (q = k[s])[1]) > d) {
				break
			} else {
				m.push(q[0]); --k.length;
				c = true
			}
		}
		c && m.sort(function(t, l) {
			return t.prototype.Lvl - l.prototype.Lvl
		});
		if (a = f[d]) {
			s = a.length;
			while (s--) {
				j -= (i[g++] = a[s]).prototype.Lvl
			}
		}
		b = m[s = (p = m.length) - 1].prototype.Lvl;
		while (j > 0) {
			if (s && b > j)

			//$User.Server.DataURL+
			{
				while (--s && m[s].prototype.Lvl > j) {}
				p = s + 1;
				b = m[s].prototype.Lvl
			}
			j -= (i[g++] = m[Math.floor(Math.random() * p)]).prototype.Lvl
		}
		e.NumZombies += g;
		e.SetTimeoutZombie(i, h)
	},
	SelectFlagZombie1: function(d) {
		var h = oP,
		c = [],
		a = 0,
		g = h.ArZ,
		f = oS.LargeWaveFlag[h.FlagZombies],
		e = h.SumToZombie,
		b = !f ? 150 : (f.style.top = "5px", --d, c[a++] = oS.FlagZombie || oFlagZombie, 30);
		while (d > 0) {
			d -= (c[a++] = g[Math.floor(Math.random() * $SEql(d, e))]).prototype.Lvl
		}
		h.NumZombies += a;
		h.SetTimeoutZombie(c, b)
	},
	SetTimeoutTomZombie: function(c) {
		var f = [],
		d = [],
		x=[],
		z=[],
		e = 0,
		v=0,
		a = c.length,
		b,
		y,
		g;
		for (b in oGd.$Tombstones) {
			g = b.split("_");
			d[e] = (f[e] = new c[Math.floor(Math.random() * a)]).CustomBirth(g[0], g[1], 100); ++e
		}
		for (y in oGd.$Tombstones1) {
			g = y.split("_");
			x[v] = (z[v] = new c[Math.floor(Math.random() * a)]).CustomBirth(g[0], g[1], 100),z[v].pz=true; ++v
		}
		this.AppearUP(d, f, e);
		this.AppearUP(x, z, v,1)
	},
	SetTimeoutTomZombies1: function(c) {
		var x=[],
		z=[],
		v=0,
		a = c.length,
		y,
		g;
		for (y in oGd.$Tombstones1) {
			g = y.split("_");
			x[v] = (z[v] = new c[Math.floor(Math.random() * a)]).CustomBirth(g[0], g[1], 100),z[v].pz=true; ++v
		}
		this.AppearUP(x, z, v,1)
	},
	SetTimeoutWaterZombie: function(j, b, e, h) {
		var f = oGd.$LF,
		l = [],
		c = f.length,
		m = [],
		k = [],
		g = h.length,
		a,
		d = b - j + 1;
		while (--c) {
			f[c] == 2 && l.push(c)
		}
		a = l.length;
		c = e;
		while (c--) {
			k[c] = (m[c] = new h[Math.floor(Math.random() * g)]).CustomBirth(l[Math.floor(Math.random() * a)], Math.floor(j + Math.random() * d))
		}
		this.AppearUP(k, m, e)
	},
SetTimeoutAirdropZombie:function(j, b, Num, h, pz) {//仿蹦极空投
  var l = [],
    m = [],
    k = [],
    g = h.length,
    a,
    d = b - j + 1;
	PlayAudio("bungee");
  a = l.length;
  c = Num;
  while (c--) {
	let Z=h[Math.floor(Math.random() * g)];
	let ZR=[];
	for (i=1;i<=oS.R;i++){
		Z.prototype.CanPass(i,oGd.$LF[i])&&ZR.push(i);
	}
    k[c] = (m[c] = new Z).CustomBirth(ZR[Math.floor(Math.random() * ZR.length)], Math.floor(j + Math.random() * d), 100, "auto")
  }
  oP.NumZombies += Num;
  asyncInnerHTML(k.join(""),
    function(h, f) {
      EDPZ.appendChild(h);
      var e = f.length,
        g, A, B, TBtop;
      while (e--) {
        g = f[e];
        let Ele = $(g.id).childNodes[1];
        let Ttop = parseInt(Ele.style.top);
        g.Birth.call(g);
        SetBlock(g.Ele);
        pz && g.bedevil(g);
		g.Altitude=4;
		g.FallDownZombie=true;
        g.BungeeEle = NewImg(0, "images/Zombies/BungeeZombie/BungeeBringZombie.png", "z-index: " + (3 * g.R) + ";left:" + (g.ZX - 100) + "px;top:" + (Ttop + g.pixelTop - 1900) + "px", EDPZ);
        Ele.style.top = "-900px";
        oSym.addTask(5,
          function(l, k, j,g) {
			if(!g.FallDownZombie)return;//预留保护伞
            k = Math.min(k + j, 0);
            SetStyle(l, {
              top: k + "px"
            });
            !(k == 0) ? oSym.addTask(5, arguments.callee, [l, k, j,g]):(g.Altitude=1,oSym.addTask(2,function(g){g.FallDownZombie=false},[g]))
          },
          [g.EleBody, B = -900, -B * 0.05,g]);//僵尸落下
        oSym.addTask(5,
          function(l, k, j, i, Dire) {
            k = Dire ? Math.max(k - j, A) : Math.min(k + j, i);
            SetStyle(l, {
              top: k + "px"
            });
            k == i && (Dire = 1); //回去
            !(k == A) ? oSym.addTask(5, arguments.callee, [l, k, j, i, Dire]): ClearChild(l)
          },
          [g.BungeeEle, A = Ttop + g.pixelTop - 1900, ((TBtop = Ttop + g.pixelTop - 900) - A) * 0.05, TBtop, 0]);
      }
    }, m)
},
	AppearUP: function(a, c, b,pz) {
		oP.NumZombies += b;
		asyncInnerHTML(a.join("_"),
		function(h, f) {
			EDPZ.appendChild(h);
			var e = f.length,
			g, d;
			while (e--) {
				g = f[e];
				g.Birth.call(g);
				SetBlock(g.Ele);
				pz&&g.bedevil(g);
				oSym.addTask(10,
				function(l, k, i, j,pz) {
					k = Math.max(k - j, 0);
					SetStyle(l, {
						top: k + "px",
						clip: "rect(0,auto," + (i += j) + "px,0)"
					});
					k && oSym.addTask(10, arguments.callee, [l, k, i, j])
				},
				[g.EleBody, d = g.height, 0, d * 0.1,pz])
			}
		},
		c)
	},
	SetTimeoutZombie: function(b, d) {
		var f = [],
		c = [],
		e = 0,
		g = 0,
		h=0,
		a = b.length;
		while (e < a) {
			if(b[e].prototype.FallDownZombie){
				b[e].prototype.prepareBirth();
				oP.MonPrgs();
				++e;
				continue
			}
			c[h] = (f[h] = new b[e]).prepareBirth(g);
			g += d;
			++e;
			++h;
		}
		asyncInnerHTML(c.join(""),
		function(k, j) {
			EDPZ.appendChild(k);
			var h = j.length;
			while (h--) {
			  j[h].Birth()
			}
		},f)
	},
	FlagPrgs: function() {
		var f = oP,
		c = f.FlagZombies,
		e = f.FlagToSumNum,
		a = 139 - c * f.FlagHeadStep,
		d = $SSml(c, e.a1, e.a2),
		b;
		f.FlagNum > (c = ++f.FlagZombies) ? ($("imgFlagHead").style.left = a + "px", $("imgFlagMeterFull").style.clip = "rect(0,157px,21px," + (a + 11) + "px)", (b = $SEql(c, f.FlagToMonitor)) && oSym.addTask(1690,
		function(g) { ! g[1] && (g[0](), g[1] = 1)
		},
		[b]), oSym.addTask(1990,
		function(g) {
			var h = oP;
			h.ReadyFlag == g++&&(h.ReadyFlag = g, h.FlagPrgs())
		},
		[c])) : ($("imgFlagHead").style.left = "-1px", $("imgFlagMeterFull").style.clip = "rect(0,157px,21px,0)");
		f.SelectFlagZombie.call(f, d, c);
		f.UserDefinedFlagFunc && f.UserDefinedFlagFunc()
	},
	Monitor: function(a, b) {
		a && a.f.apply(a.f, a.ar);
		oP.UserDefinedFlagFunc = b ? b: null; (function() {
			oZ.traversalOf();
			oSym.addTask(10, arguments.callee, [])
		})()
	}
},
oGd = {
	Init: function() {
		this.$ = [];
		this.$Crater = [];
		this.$Ladder=[];
		this.$Tombstones = {};
		this.$Tombstones1= {};
		this.$Torch = [];
		this.$Plantern = [];
		this.$LF = oS.LF;
		this.$ZF = oS.ZF;
		this.$Ice = [];
		this.$JackinTheBox = 0;
		this.$Balloon = new Array(oS.R + 1);
		this.$Fog = []
	},
	add: function(c, a, b, d) {
		let canjinyin;
		(b = (d = this.$)[a])&& (b.Die(),canjinyin=true);
		d[a] = c
		return canjinyin
	},
	del: function(a) {
		delete this.$[a.R + "_" + a.C + "_" + a.PKind]
	},
	MakeFog: function() {
		var d = "",
		g = tx = ri = cj = 0,
		c = oGd.$Fog,
		b, a = 2 * oS.HaveFog + 3,
		e = (function() {
			return function(f) {
				var h = $User.Browser.IE && !$User.Browser.IE9;
				d += '<img id="' + f + '" src="images/interface/fog' + Math.floor(Math.random() * 4) + "." + (h ? "gif": "png") + '" style="left:' + g + "px;top:" + tx + 'px">'
			}
		})();
		for (ri = 1, tx = 0; ri < 7; g = 0, ri++) {
			for (ci = 0; ci <= a; ci++) {
				e(c[b = ri + "_" + ci] = "Fog" + b);
				g += 35
			}
			tx += 90
		}
		NewEle("dFog", "div", "", {
			innerHTML: d
		},
		EDAll)
	},
	MoveFogLeft: function(a) { (function(c, d, b, e) {
			d -= 50;
			d > b ? (c.style.left = d + "px", oSym.addTask(5, arguments.callee, [c, d, b, e])) : (c.style.left = b + "px", e && e())
		})($("dFog"), 900, GetX(oS.C - oS.HaveFog) - 30, a)
	},
	MoveFogRight: function() {
		//if (arguments.callee && arguments.callee.caller.caller == null) {
		//    return
		//} 
		(function(a, b) { (b += 50) < 901 ? (a.style.left = b + "px", oSym.addTask(5, arguments.callee, [a, b])) : a.style.left = "900px"
		})($("dFog"), GetX(oS.C - oS.HaveFog) - 3)
	},
	GatherFog: function(e, s, y, u, z) {
		var d = e - y,
		c = e + y,
		r = s - u,
		q = s + u,
		f = [SetNone, SetBlock][z],
		x = oS.C,
		n = oS.R,
		j = x + 1,
		h = oS.HaveFog,
		a = h * 2,
		l = [],
		m,
		k,
		w,
		p = function(i) {
			return (i - x) * 2 + a
		},
		t = function(i) {
			return (i - x) * 2 + a - 2
		};
		if (d > 0) {
			m = t(r > 0 ? r + 1 : 1);
			k = p(q > j ? j: q - 1);
			do {
				m > -1 && l.push("Fog" + d + "_" + m)
			} while ( m ++< k )
		} else {
			d = 0
		}
		if (c <= n) {
			m = t(r > 0 ? r + 1 : 1);
			k = p(q > j ? j: q - 1);
			do {
				m > -1 && l.push("Fog" + c + "_" + m)
			} while ( m ++< k )
		} else {
			c = n + 1
		}++d; --c;
		m = t(r < 1 ? 1 : r);
		k = p(q > j ? j: q);
		w = m;
		do {
			do {
				m > -1 && l.push("Fog" + d + "_" + m)
			} while ( m ++<= k );
			m = w
		} while ( d ++< c );
		for (m = 0; m < l.length; f($(l[m])), m++) {}
		if (z) {
			var b = oGd.$Torch,
			g;
			for (w in b) {
				g = $P[b[w]];
				this.GatherFog(g.R, g.C, 1, 1, 0)
			}
			b = oGd.$Plantern;
			for (w in b) {
				g = $P[b[w]];
				this.GatherFog(g.R, g.C, 2, 3, 0)
			}
		}
	}
},
oZ = {
	Init: function(b) {
		this.$ = [];
		this.$R = [];
		var a;
		for (a = b; a; this.$[a] = [], this.$R[a--] = []) {}
	},
	add: function(b, a) { (a = oZ.$[b.R]).push(b);
		a.sort(function(d, c) {
			return d.AttackedLX - c.AttackedLX
		});
		a.RefreshTime = oSym.Now
	},
	getZ0: function(b, d) {
		if (d < 1 || d > oS.R) {
			return
		}
		var c = 0,
		e = this.$[d],
		f,
		a = e.length;
		while (c < a && (f = e[c++]).AttackedLX <= b) {
			if (f.PZ && f.HP && f.AttackedRX >= b) {
				return f
			}
		}
	},
	getHZ0: function(b, d) {
		if (d < 1 || d > oS.R) {
			return
		}
		var c = 0,
		e = this.$[d],
		f,
		a = e.length;
		while (c < a && (f = e[c++]).AttackedLX <= b) {
			if (!(f.PZ)&&(f.HP) && f.AttackedRX >= b) {
				return f
			}
		}
	},
	getZ1: function(h, b) {
		if (b < 1 || b > oS.R) {
			return
		}
		var d = 0,
		j = this.$[b],
		f = this.$R[b],
		g,
		c,
		k,
		e; (k = j.RefreshTime) == f.RefreshTime ? g = f: (g = (this.$R[b] = j.slice(0)).sort(function(l, i) {
			return i.AttackedRX - l.AttackedRX
		})).RefreshTime = k;
		e = g.length;
		while (d < e && (c = g[d++]).AttackedRX >= h) {
			if (c.PZ && c.HP && c.AttackedLX <= h) {
				return c
			}
		}
	},
		getHZ1: function(h, b) {
		if (b < 1 || b > oS.R) {
			return
		}
		var d = 0,
		j = this.$[b],
		f = this.$R[b],
		g,
		c,
		k,
		e; (k = j.RefreshTime) == f.RefreshTime ? g = f: (g = (this.$R[b] = j.slice(0)).sort(function(l, i) {
			return i.AttackedRX - l.AttackedRX
		})).RefreshTime = k;
		e = g.length;
		while (d < e && (c = g[d++]).AttackedRX >= h) {
			if ((!c.PZ) && c.HP && c.AttackedLX <= h) {
				return c
			}
		}
	},
	getArZ: function(e, d, b) {
		var g = 0,
		l = this.$[b],
		f = [],
		k = 0,
		c,
		h = l.length,
		j;
		while (g < h && (j = (c = l[g++]).AttackedLX) < d) {
			c.PZ && c.HP && (j > e || c.AttackedRX > e) && (f[k++] = c)
		}
		return f
	},
	getArHZ: function(e, d, b) {
		var g = 0,
		l = this.$[b],
		f = [],
		k = 0,
		c,
		h = l.length,
		j;
		while (g < h && (j = (c = l[g++]).AttackedRX) < d) {
			!c.PZ && c.HP && (j > e || c.AttackedLX > e) && (f[k++] = c)
		}
		return f
	},
	getRangeLeftZ: function(e, d, b) {
		if (b < 1 || b > oS.R) {
			return
		}
		var g = 0,
		l = this.$[b],
		f = [],
		k = 0,
		c,
		h = l.length,
		j;
		while (g < h && (j = (c = l[g++]).AttackedLX) < d) {
			if (c.PZ && c.HP && (j > e || c.AttackedRX > e)) {
				return c
			}
		}
		return
	},
	getRangeLeftHZ: function(e, d, b) {
		if (b < 1 || b > oS.R) {
			return
		}
		var g = 0,
		l = this.$[b],
		f = [],
		k = 0,
		c,
		h = l.length,
		j;
		while (g < h && (j = (c = l[g++]).AttackedRX) > e) {
			if (!c.PZ && c.HP && (j > e || c.AttackedRX < d)) {
				return c
			}
		}
		return
	},
	moveTo: function(g, f, c) {
		var b = this.$[f],
		a = this.$[c],
		e = b.length,
		d;
		while (e--) { (o = b[e]).id == g && (b.splice(e, 1), o.R = c, a.push(o), (a.sort(function(i, h) {
				return i.AttackedLX - h.AttackedLX
			})).RefreshTime = b.RefreshTime = oSym.Now, e = 0)
		}
	},
	traversalOf: function() {
		var a, b = this.$,
		j, l = 0,
		d = 0,
		k = 1000,
		i, h, f = [function(n) {
			d = 1;
			k = i
		},
		function(n) { (i = n.AttackedLX) > k && (l = d = 1);
			k = i
		}],
		e = b.length,
		m,
		c,
		g; (function(r) {
			var q = (j = b[r]).length,
			n = arguments.callee,
			p = oT.$[r],
			s = oT.$L[r];
			while (q--) {
				a = j[q];
				a!==undefined&&(a.HP&& a.PZ && a.ZX < 901 && oT["chkD" + a.WalkDirection](a, r, p, s),a.HP<=0 ? (j.splice(q, 1), f[0](a)) : f[a.ChkActs(a, r, j, q)](a))
			}
			l ? (l = d = 0, j.sort(function(u, t) {
				return u.AttackedLX - t.AttackedLX
			}), j.RefreshTime = oSym.Now) : d && (d = 0, j.RefreshTime = oSym.Now); --r && oSym.addTask(0, n, [r])
		})(b.length - 1)
	}
},
oT = {
	Init: function(b) {
		this.$ = [];
		this.$L = [];
		for (var a = b; a;) {
			this.$[a] = [];
			this.$L[a--] = []
		}
	},
	add: function(f, c, g) {
		if (f <= 0 || f > oS.R) {
			return
		}
		var e = this.$[f],
		d = c.length,
		b;
		while (d--) {
			b = c[d];
			e.push([b[0], b[1], b[2], g])
		}
		e.sort(function(i, h) {
			return h[1] - i[1]
		});
		e.RefreshTime = new Date
	},
	chkD0: function(g, e, d, h) {
		var f = g.AttackedLX,
		c = 0,
		b, a;
		while (c < d.length && (b = d[c])[1] >= f) { (a = $P[b[3]]).canTrigger && b[0] <= f && a.TriggerCheck(g, b[2], c); ++c
		}
	},
	chkD1: function(b, e, c, g) {
		var j = b.AttackedLX,
		h = b.AttackedRX,
		f = 0,
		m, l, d, a, k; (l = c.RefreshTime) == g.RefreshTime ? m = g: (m = (this.$L[e] = c.slice(0)).sort(function(n, i) {
			return n[0] - i[0]
		})).RefreshTime = l;
		while (f < m.length && (d = m[f])[0] <= h) { (a = $P[d[3]]).canTrigger && d[1] >= h && a.TriggerCheck(b, d[2], f); ++f
		}
	},
	delP: function(e) {
		var b = e.oTrigger,
		f = e.id,
		d, a, c;
		for (d in b) {
			for (c = (a = this.$[d]).length; c--; a[c][3] == f && a.splice(c, 1)) {}
			a.RefreshTime = new Date
		}
	},
	indexOf: function(j, d) {
		var f = new RegExp(d + ",", "g"),
		h = (j.toString() + ",").replace(f, "┢,").replace(/[^,┢]/g, ""),
		i = 0,
		g = 0,
		b = [];
		for (; (g = h.indexOf("┢", g)) > 0; b.push((g++-i++-2) / 3)) {}
		return b
	}
},
asyncInnerHTML = function(d, c, a) {
	var b = $n("div"),
	e = document.createDocumentFragment();
	b.innerHTML = d; (function(g) {
		var f = arguments.callee;
		g--?(e.appendChild(b.firstChild), setTimeout(function() {
			f(g)
		},
		0)) : c(e, a)
	})(b.childNodes.length)
},
WhichMouseButton = function(a) {
	a = window.event || a;
	var b = $User.Browser;
	return ! b.Gecko ? $SEql(a.button, {
		1 : 1,
		0 : b.IE ? 2 : 1,
		2 : 2,
		"default": 1
	}) : $SEql(a.which, {
		1 : 1,
		3 : 2,
		"default": 1
	})
},
GroundOnmousedown = function(i) {
	i = window.event || i;
	var a = i.clientX - EDAlloffsetLeft + EBody.scrollLeft || EElement.scrollLeft,
	k = i.clientY + EBody.scrollTop || EElement.scrollTop,
	g = ChosePlantX(a),
	h = ChosePlantY(k),
	d = g[0],
	c = h[0],
	f = h[1],
	b = g[1],
	j = GetAP(a, k, f, b);
	switch (oS.Chose) {
	case 1:
		WhichMouseButton(i) < 2 ? GrowPlant(j[0], d, c, f, b) : (PlayAudio("tap"), CancelPlant());
		break;
	case - 1 : WhichMouseButton(i) < 2 ? (PlayAudio("plant2"), ShovelPlant(j)) : (PlayAudio("tap"), CancelShovel())
	}
},
GetAP = function(a, h, d, c) {
	var f, i = oGd.$,
	e, g = [],
	b;
	for (f = 0; f < 4; g.push(e = i[d + "_" + c + "_" + f++]), e && !(a < e.pixelLeft || a > e.pixelRight || h < e.pixelTop || h > e.pixelBottom) && (b = e)) {}
	return [g, b]
},
GroundOnkeydown = function(b) {
	var a;
	if ((a = (b || event).keyCode) == 27) {
		switch (oS.Chose) {
		case 1:
			CancelPlant();
			break;
		case - 1 : CancelShovel()
		}
		return (false)
	} else { ! oS.Chose && KeyBoardGrowPlant(a)
	}
},
KeyBoardGrowPlant = function(b, a) {
	a = a || 0;
	if (b > 47 && b < 58) {
		switch (a) {
		case 0:
			ChosePlant({
				clientX:
				450,
				clientY: 300
			},
			String.fromCharCode(b))
		}
	}
},
GroundOnmousemove = function() {},
GroundOnmousemove1 = function(j) {
	j = window.event || j;
	var d = j.clientX - EDAlloffsetLeft + EBody.scrollLeft || EElement.scrollLeft,
	b = j.clientY + EBody.scrollTop || EElement.scrollTop,
	k = oS.ChoseCard,
	h = ChosePlantX(d),
	i = ChosePlantY(b),
	f = h[0],
	c = i[0],
	g = i[1],
	a = h[1],
	m = GetAP(d, b, g, a);
	var l = ArCard[k].PName.prototype;
	SetStyle($("MovePlant"), {
		left: d - 0.5 * (l.beAttackedPointL + l.beAttackedPointR) + "px",
		top: b + 20 - l.height + l.GetDY(g, a, m[0]) + "px"
	});
	l.CanGrow(m[0], g, a) ? SetStyle($("MovePlantAlpha"), {
		visibility: "visible",
		left: f + l.GetDX() + "px",
		top: c - l.height + l.GetDY(g, a, m[0]) + "px"
	}) : SetHidden($("MovePlantAlpha"))
},
GroundOnmousemove2 = function(k) {
	k = window.event || k;
	var d = k.clientX - EDAlloffsetLeft + EBody.scrollLeft || EElement.scrollLeft,
	b = k.clientY + EBody.scrollTop || EElement.scrollTop,
	m = oS.ChoseCard,
	h = ChosePlantX(d),
	i = ChosePlantY(b),
	f = h[0],
	c = i[0],
	g = i[1],
	a = h[1],
	n = GetAP(d, b, g, a);
	var j = n[1],
	l = j ? j.id: "",
	p = oS.MPID;
	p != l && (p && SetAlpha($(p).childNodes[1], 100, 1), (oS.MPID = l) && SetAlpha($(l).childNodes[1], 60, 0.6));
	SetStyle($("tShovel"), {
		left: d - 15 + "px",
		top: b - 16 + "px"
	})
},
DisplayZombie = function() {
	SetVisible($("bShowHandBook"));
	var d = oP.AZ.slice(0),
	b = d.length,
	c,
	g,
	h = $("dZombie"),
	f = [],
	e = [],
	a;
	while (b--) {
		d[b][0].prototype.CanDiaplay == 0 && d.splice(b, 1)
	}
	c = b = d.length;
	while (c--) {
		f.push(Math.floor(150 + Math.random() * 444))
	}
	f.sort(function(j, i) {
		return j - i
	});
	while (b) {
		g = d[a = Math.floor(Math.random() * b)][0].prototype;
		g.CanDisplay ? (d.splice(a, 1), e[b--] = g.getHTML("", Math.floor(50 + Math.random() * 201) - g.width * 0.5, f[b] - g.height, 1, "block", "auto", g.GetDTop, g.PicArr[g.StandGif])) : --b
	}
	asyncInnerHTML(e.join(""),
	function(i) {
		h.appendChild(i)
	})
},
AutoSelectCard = function() {
	var c = oS.ArCard,
	b = -1,
	a = c.length;
	while (++b < a) {
		SelectCard(c[b].prototype.EName)
	}
},
InitPCard = function() {
	var d = "",
	f, e = oS.ArCard,
	a = e.length,
	b = 0,
	c;
	while (b < a) {
		f = e[b];
		c = f.prototype;
		if (!c.CanSelect) {++b;
			continue
		}
		ArPCard[EName = c.EName] = {
			Select: 0,
			PName: f
		};
		d += '<div class="span1" id="Card' + EName + '" onmouseout="SetHidden($(\'dTitle\'))" onmousemove="ViewCardTitle(' + EName + ',event)" onclick="SelectCard(\'' + EName + '\')"><img src="' + c.PicArr[0] + '"><span class="span2">' + c.SunNum + "</span></div>";
		b++%6 == 5 && (d += "<br>")
	}
	$("dPCard").innerHTML = d
},
InitHandBookPCard = function() {
	PlayAudio("gravebutton");
	var d = "",
	g, f, e = [oPeashooter, oSunFlower, oCherryBomb, oWallNut, oPotatoMine, oSnowPea, oChomper, oRepeater, oPuffShroom, oSunShroom, oFumeShroom, oGraveBuster, oHypnoShroom, oScaredyShroom, oIceShroom, oDoomShroom, oLilyPad, oSquash, oThreepeater, oTangleKelp, oJalapeno, oSpikeweed, oTorchwood, oTallNut, oSeaShroom, oPlantern, oCactus, oBlover, oSplitPea, oStarfruit, oPumpkinHead,oCabbage,oFlowerPot, oCoffeeBean, oGarlic, oUmbrellaLeaf,oMelonPult,oWinterMelon,oGatlingPea,oSniperPea,oGloomShroom, oTwinSunflower, oSpikerock],
	a = e.length,
	b = 0,
	c;
	while (b < a) {
		g = e[b];
		c = g.prototype;
		f = c.EName;
		d += '<div class="span1" onclick="ViewProducePlant(' + f + ')"><img src="' + c.PicArr[0] + '"><div class="span2">' + c.SunNum + "</div></div>";
		b++%6 == 5 && (d += "<br>")
	}
	$("dHandBookPCard").innerHTML = d;
	ViewProducePlant(e[0]);
	$("dHandBookPZ").className = "WindowFrame Almanac_PlantBack";
	SetVisible($("dHandBookPZ"));
	SetNone($("dHandBookZ"));
	SetBlock($("dHandBookP"))
},
InitHandBookZCard = function() {
	PlayAudio("gravebutton");
	var d = "",
	g, f, e = [oZombie, oFlagZombie, oConeheadZombie, oPoleVaultingZombie, oBucketheadZombie, oNewspaperZombie,oScreenDoorZombie,oFootballZombie,oDancingZombie,oBackupDancer,oDuckyTubeZombie1,oSnorkelZombie,oZomboni,oDolphinRiderZombie,oImp,oJackinTheBoxZombie,oBalloonZombie,oDiggerZombie,oPogoZombie,oBungeeZombie,oLadderZombie,oCatapultZombie,oGargantuar],
	a = e.length,
	b = 0,
	c;
	while (b < a) {
		g = e[b];
		c = g.prototype;
		f = c.EName;
		d += '<div class="span1" onclick="ViewProduceZombie(' + f + ')"><img src="' + c.PicArr[0] + '"><div class="span2">' + c.SunNum + "</div></div>";
		b++
	}
	$("dHandBookZCard").innerHTML = d;
	ViewProduceZombie(e[0]);
	$("dHandBookPZ").className = "WindowFrame Almanac_ZombieBack";
	SetVisible($("dHandBookPZ"));
	SetNone($("dHandBookP"));
	SetBlock($("dHandBookZ"))
},
ViewProducePlant = function(b) {
	PlayAudio("plant1");
	var a = b.prototype;
	$("pHandBookPlant").style.backgroundImage = "url(" + a.PicArr[a.StaticGif] + ")";
	$("dProducePlant").innerHTML =a.Produce;
	innerText($("dHandBookPlantName"), a.CName);
	innerText($("spSunNum"), a.SunNum);
	innerText($("spCoolTime"), a.coolTime + "秒");
	$("pPlantBack").style.backgroundPosition = -200 * a.BookHandBack + "px 0"
},
ViewProduceZombie = function(b) {
	PlayAudio("plant1");
	var a = b.prototype;
	$("pHandBookZombie").style.background = "url(" + a.PicArr[a.jinyinGif?(Math.random()*100>a.jinyinnum?a.StaticGif:a.jinyinGif):a.StaticGif] + ") no-repeat scroll " + a.BookHandPosition;
	$("dProduceZombie").innerHTML = a.Produce;
	innerText($("dHandBookZombieName"), a.CName);
	$("pZombieBack").style.backgroundPosition = -200 * a.BookHandBack + "px 0"
},
ViewCardTitle = function(b, c) {
	c = c || window.event;
	var f = $("dTitle"),
	a = b.prototype;
	f.innerHTML = a.CName + "<br>冷却时间:" + a.coolTime + "秒<br>" + (oS.DKind && a.night ? '<span style="color:#F00">夜行性的--在白天会睡觉</span><br>' + a.Tooltip: a.Tooltip || ('<span style="text-align:left">' + a.Produce + "</span>"));
	SetStyle(f, {
		left: c.clientX + (EBody.scrollLeft || EElement.scrollLeft) - 3 + "px",
		top: c.clientY + 18 + EBody.scrollTop || EElement.scrollTop + "px",
		visibility: "visible"
	})
},
SetPlusZombie=function(){
	let a=prompt("请输入出怪倍率（1～20的整数）");
	if(a<1||a>20||parseInt(a)!=a||Math.floor(a)!=a)return alert("请输入1～20的整数!");
	oS.plusZombie=a;
	alert("已设置为"+a+"倍出怪");
},
PrivateTombstones=function(h,b){
	var f
	if(oGd.$Tombstones1[h+ "_" +b]){
	ClearChild($("dTombstones1" + h+ "_" +b));
	delete oGd.$Tombstones1[h+ "_" +b];
	}
	if(!oGd.$Tombstones[h+ "_" +b]){
for (f = 0; f < 4; f++) { (l = oGd.$[h+ "_" + b+"_"+f]) && l.Die()
		} 
A= NewEle("dTombstones" +h+ "_"+b, "div", "position:absolute;width:86px;height:91px;left:" + (GetX(b) - 43) + "px;top:" + (GetY(h) - 91) + "px", 0, EDAll);
oGd.$Tombstones[h+ "_" +b] = 1;
h = Math.floor(Math.random() * 4);
b = Math.floor(Math.random() * 2);
var c;
(A.appendChild(c = (NewEle("", "div", "background-position:-" + 86 * h + "px -" + 91 * b + "px", {
    className: "Tom1"
  },
  A)).cloneNode(false))).className = "Tom2";
	}
 },
PrivateTombstones1=function(h,b){
	var f;
	if(oGd.$Tombstones[h+ "_" +b]){
	ClearChild($("dTombstones" + h+ "_" +b));
	delete oGd.$Tombstones[h+ "_" +b];
	}
	if(!oGd.$Tombstones1[h+ "_" +b]){
A= NewEle("dTombstones1" +h+ "_"+b, "div", "position:absolute;width:86px;height:91px;transform:rotateY(180deg);left:" + (GetX(b) - 43) + "px;top:" + (GetY(h) - 91) + "px", 0, EDAll);
oGd.$Tombstones1[h+ "_" +b] = 1;
h = Math.floor(Math.random() * 4);
b = Math.floor(Math.random() * 2);
var c;
(A.appendChild(c = (NewEle("", "div", "background-position:-" + 86 * h + "px -" + 91 * b + "px", {
    className: "Tom1"
  },
  A)).cloneNode(false))).className = "Tom2";
	}
 },	
CheckEditZombie=function(){
	let s=$User.Visitor.Progress;
	if(s>42){
		cPoleVaultingZombie=oPoleVaultingZombie;
	var oPoleVaultingZombie = InheritO(OrnNoneZombies, {
        EName: "oPoleVaultingZombie",
        CName: "撑杆僵尸",
        HP: 600,
        width: 348,
        height: 218,
        OSpeed: 3.2,
        Speed: 3.2,
	    HitAttack:1000,
        beAttackedPointL: 215,
        beAttackedPointR: 260,
        StandGif: 13,
        GetDX: function() {
            return -238
        },
        GetDY: function() {
            return 2
        },
        Lvl: 4,
        SunNum: 150,
		    jinyinGif:14,
		    ZKind:-2,
        BookHandPosition: "-30px 70%",
        PicArr: (function() {
            var a = "images/Zombies/PoleVaultingZombie/";
            return ["images/Card/Zombies/PoleVaultingZombie.png", a + "0.gif", a + "PoleVaultingZombie.gif", a + "PoleVaultingZombieAttack.gif", a + "PoleVaultingZombieLostHead.gif", a + "PoleVaultingZombieLostHeadAttack.gif", a + "PoleVaultingZombieHead.gif" + $Random, a + "PoleVaultingZombieDie.gif" + $Random, a + "BoomDie.gif" + $Random, a + "PoleVaultingZombieWalk.gif", a + "PoleVaultingZombieLostHeadWalk.gif", a + "PoleVaultingZombieJump.gif", a + "PoleVaultingZombieJump2.gif", a + "1.gif", a + "jinyinrun.gif",a + "jinyinjump.gif"]
        })(),
        AudioArr: ["polevault", "grassstep"],
        Produce: '撑杆僵尸运用标杆高高地跃过障碍物。<br>韧性：<font color="#FF0000">中（600)</font><br>精英形态一：反向，跳跃完毕后于3×3植物上召唤血量低的普通撑杆<br>精英形态二：箭头撑杆，自身行进至第七列时自动锁定本行最靠右的植物并跳过它，跳跃时碾压身下的植物<br>速度：<font color="#FF0000">快,而后慢(跳跃后)</font><BR>特点：<font color="#FF0000">跃过他所碰到的“第一株”植物</font><br>一些僵尸渴望走得更远、得到更多，这也促使他们由普通成为……不那么普通？那就是撑杆僵尸。',
        getShadow: function(a) {
            return "left:" + (a.beAttackedPointL - 20) + "px;top:" + (a.height - 35) + "px"
        },
        GoingDieHead: function(c, a, b) {
            oSym.addTask(200, ClearChild, [NewImg(0, a[b.HeadGif] + Math.random(), "left:" + b.X + "px;top:" + (b.pixelTop - 20) + "px;z-index:" + b.zIndex, EDPZ)])
        },
		  bedevil: function(c,a) {
    !(c.num>=50 && c.NormalAttack != oGargantuar.prototype.NormalAttack) && c.ExchangeLR(c, 1);
    c.WalkDirection = 1;
    c.ZX = c.AttackedRX;
    c.ChkActs = c.ChkActs1;
	if(!a){
	c.JudgeAttack = c.JudgeAttackH;
    c.PZ = 0;
    oP.MonPrgs()
	}
  },
PoleNum:0,
        JudgeAttack: function() {
            var g = this,
                b = g.ZX,
                d = g.R + "_",
                c = GetC(b),
                h = oGd.$,
                f,
                a,
                e = b - 74;
			if(!g.JudgeAttackH1()){
            for (f = c - 2; f <= c; f++) {
                if (f > 9) {
                    continue
                }
                for (a = 2; a > -1;
                    (p = h[d + f + "_" + a--]) && (p.EName != "oBrains" ? p.AttackedRX >= e && p.AttackedLX < b && p.canEat && (a = -1,++g.PoleNum>2&&(g.JudgeAttackH1=CZombies.prototype.JudgeAttackH1, g.JudgeAttackH= CZombies.prototype.JudgeAttackH,g.JudgeAttack = CZombies.prototype.JudgeAttack), g.NormalAttack(g.id, p.id, p.AttackedLX)) : p.AttackedRX >= b && p.AttackedLX < b && (a = -1, g.JudgeAttack = CZombies.prototype.JudgeAttack, g.JudgeAttackH1= CZombies.prototype.JudgeAttackH1,(g.NormalAttack = CZombies.prototype.NormalAttack)(g.id, p.id)))) {}
               }
			}
        },
  JudgeAttackH: function() {
    var e = this,
      d = oZ.getZ0(e.ZX + 74, e.R),
      f = e.id,
      c;
    d && d.AttackedLX < oS.W && d.Altitude == 1 && !e.isAttacking && (++e.PoleNum>2&&(e.JudgeAttackH1 = CZombies.prototype.JudgeAttackH1,e.JudgeAttack=e.JudgeAttackH = CZombies.prototype.JudgeAttackH), e.NormalAttack(f, c = d.id, d.ZX+20))
  },
  jinyinAct: function(a) {
	a.num = a.Privatenum||Math.random() * 100;
    a.num>=50?a.ExchangeLR(a, 1):(a.PrivateAct=function(a){
	for (let i = GetC(a.ZX-30);i>=1;i--) {
        for (let j = 0; j < 4; j++) {
          let g = oGd.$[a.R + "_" + i + "_" + j];
        GetC(a.ZX+30)<=8&&a.canWalk(a,a.id)&&a.PZ&&!a.isAttacking&&g&&g.canEat&&(++a.PoleNum>2&&(a.JudgeAttackH1 = CZombies.prototype.JudgeAttackH1,
			  a.JudgeAttackH= CZombies.prototype.JudgeAttackH,
			  a.JudgeAttack = CZombies["prototype"][a.PZ?"JudgeAttack":"JudgeAttackH"]),
			a.NormalAttack(a.id,g.id,g.AttackedLX));
        }
      }
	},a.NormalGif=a.jinyinGif,
	a.EleBody.src=a.PicArr[a.NormalGif]);
  },
  JudgeAttackH1: function() {
    var e = this,
      d = oZ.getHZ1(e.ZX - 74, e.R),
      f = e.id,
      c;
    if (d && d.Altitude == 1) {
      !e.isAttacking && (++e.PoleNum>2&&(e.JudgeAttackH1 = CZombies.prototype.JudgeAttackH1,e.JudgeAttackH=CZombies.prototype.JudgeAttackH,e.JudgeAttack = CZombies.prototype.JudgeAttack), e.NormalAttack(f, c = d.id, d.ZX-20))
      return d
    }
  },
        getCrushed: function(a) {
            this.NormalAttack(this.id, a.id, a.AttackedLX);
            this.getCrushed = function() {
                return false
            };
            a.Stature > 0 && oSym.addTask(50,
                function(c) {
                    var b = $Z[c];
                    b && b.CrushDie()
                },
                [this.id]);
            return false
		},
        getRaven: function(a) {
            return !this.isAttacking && this.NormalAttack(this.id, a, $P[a].AttackedLX),
                0
        },
        NormalAttack: function(d, b, g) {
            var f = $Z[d],
                a = f.Ele,
                c = f.EleShadow,
                e = f.EleBody;
		f&&(f.PrivateAct=function(){});
		f.num>=50&&(PlayAudio("dancer"),f.PoleNum==1&&f.PZ&&f.ExchangeLR(f,0));
            e.src = !(f.jinyin&&f.num<50)?"images/Zombies/PoleVaultingZombie/PoleVaultingZombieJump.gif" + $Random + Math.random():"images/Zombies/PoleVaultingZombie/jinyinjump.gif" + $Random + Math.random();
            PlayAudio("grassstep");
            SetHidden(c);
            f.isAttacking = 1;
            f.Altitude = 2;
            f.getFreeze = function() {
                f.getSnowPea(f, 20)
            };
			if(f&&f.jinyin&&f.num<50){
			for(let k = 0;k <= 3;k++){
				var P=oGd.$[f.R+"_"+GetC(f.ZX-75)+"_"+k];
				f.PZ&&P&&P.getHurt(P,3,1800)
			}
			var Z=oZ[f.PZ?"getArHZ":"getArZ"](f.ZX-75,f.ZX+75,f.R);
				      Zl=Z.length;
				      while(Zl--){
						  f&&f.canWalk(f,d)&&Z[Zl].getThump(1800);
					  }
			}
            oSym.addTask(50,
                function(h) {
                    $Z[h] && PlayAudio("polevault")
                },
                [d]);
            oSym.addTask(100,
                function(m, j, i, l, n) {
                    var h = $Z[m],
                        k,
                        q,
                        r,
						Z,
						Z2;
                    h && (!((k=$P[j]||$Z[j])&&k.Stature>0)&& (h.ZX = h.AttackedLX = (h.X = (h.AttackedRX = g) - h.beAttackedPointR) + h.beAttackedPointL, SetStyle(i, {
                        left: h.X + "px"
                    })), SetVisible(l),n.src = "images/Zombies/PoleVaultingZombie/PoleVaultingZombieJump2.gif" + $Random + Math.random(),h.PoleNum>2?(oSym.addTask(80,
                        function(s, v) {
                            var u = $Z[s],
                                t;
                            u && (v.src = "images/Zombies/PoleVaultingZombie/PoleVaultingZombieWalk.gif", u.isAttacking = 0, u.Altitude = 1, u.OSpeed = u.Speed = 1.6, u.NormalGif = 9, u.LostHeadGif = 10,u.NormalAttack = (t = oGargantuar.prototype).NormalAttack, u.AttackZombie = t.AttackZombie, u.getCrushed = t.getCrushed, u.getFreeze = t.getFreeze, u.getRaven = CZombies.prototype.getRaven)
                        },
                        [m, n])):(oSym.addTask(80,
                        function(s, v) {
                            var u = $Z[s],
                                t;
                            u && (v.src = u.PicArr[u.NormalGif], u.isAttacking = 0, u.Altitude = 1)
                        },
                        [m, n])));
					var C = GetC(h.ZX);
			if(h.num>=50){
					var R = Math.max(h.R - 1,1),
                        RM = h.R + 1 <= oS.R ? h.R + 1 : oS.R;
			for(let i = R;i <= RM;i++){
                    for(let j = C - 1;j <= C + 1;j++){
                        for(let k = 0;k <= 3;k++){
                            let p = oGd.$[i+"_"+j+"_"+k];
							h&&h.PZ&&h.canWalk(h,m)&&p&&((Z=CustomZombie(oPoleVaultingZombie,i,j,!h.PZ)).HP*=0.2,Z.BreakPoint=40,Z.jinyinnum=0);
                        }
                    }
				  var Z=oZ[h.PZ?"getArHZ":"getArZ"](h.ZX-100,h.ZX+100,i);
				      Zl=Z.length;
				      while(Zl--){
						  h&&h.canWalk(h,m)&&((Z2=CustomZombie(oPoleVaultingZombie,i,GetC(Z[Zl].ZX),!h.PZ)).HP*=0.2,Z2.BreakPoint=40,Z2.jinyinnum=0);
					  }
                   }
			}
                },
                [d, b, a, c, e])
        }
  })
	};
	if(s>43){
		cNewspaperZombie=oNewspaperZombie;
		cGargantuar=oGargantuar;
		cPogoZombie=oPogoZombie;
var oGargantuar = InheritO(oZombie, {
  PicArr: (function() {
    var a = "images/Zombies/Gargantuar/",b="images/Zombies/GigaGargantuar/";
    return ["images/Card/Zombies/Gargantuar.png", a + "0.gif", a + "Walk.gif", a + "Attack.gif" + $Random + Math.random(), a + "ImpToLand.gif", a + "throwImp.gif", a + "ImplessDie.gif", a + "Die.gif", a + "ImplessWalk.gif", a + "0.gif", a + "ImplessAttack.gif" + $Random + Math.random(),b + "ImplessDie.gif",b + "ImplessWalk.gif",b + "ImplessAttack.gif" + $Random + Math.random()]
  })(),
  throwImpGif: 5,
  ImpToLandGif: 4,
  ImplessDieGif: 6,
  ImplessWalkGif: 8,
  DieGif: 7,
  Speed:2,
  OSpeed:2,
  throwImpnum: 3,
  Lvl: 8,
  HitAttack:1000,
  hasthrew: 0,
  AudioArr: ["ImpToLand", "GargantuarDie", "zaji"],
  width: 350,
  CanPass: function(d, c) {
    return c
  },
  beAttackedPointL: 154,
  beAttackedPointR: 285,
  ImplessAttackGif: 10,
  HP: 3600,
  WalkToLadder: function() {}, //不走梯子
  height: 300,
  BreakPoint: 1,
  NormalDie: function() {
    var c = this;
	if(!c.isDie){
    c.PrivateDie(c);
    PlayAudio("GargantuarDie");
    c.EleBody.src = c.PicArr[c.DieGif];
    oSym.addTask(400, ClearChild, [c.Ele]);
    c.HP = 0;
    delete $Z[c.id];
    c.PZ && oP.MonPrgs()
	}
  },
  GoingDie: function() {
    this.NormalDie()
  },
  AttackZombie: function(d, c) {
    PlayAudio("zaji");
    oSym.addTask(125,
      function(f, e) {
        var h = $Z[f],
          g;
        h && h.canWalk(h,h.id)&&h.beAttacked && ((g = $Z[e]) && g.getHit0(g, h.HitAttack, 0),
          oSym.addTask(75, function(h) {
            $Z[f] && h.JudgeAttack()
          }, [h]))
      },
      [d, c])
  },
  getShadow: function(c) {
    return "left:" + (c.beAttackedPointL - 20) + "px;top:" + (c.height - 54) + "px;width:172px;height:72px"
  },
  ChkActs: function(h, f, j, e) {
    var d, c, g, a;
    !(h.FreeFreezeTime || h.FreeSetbodyTime) ? (h.beAttacked && !h.isAttacking && h.JudgeAttack(), !h.isAttacking ? ((c = h.AttackedRX -= (d = h.Speed)) < -50 ? (j.splice(e, 1), h.DisappearDie(), g = 0) : (c < 100 && !h.PointZombie && (h.PointZombie = 1, !oS.CardKind && (StopMusic(), PlayAudio("losemusic", false)), h.ChangeR({
      R: f,
      ar: [oS.R - 1],
      CustomTop: 400 - h.height + h.GetDY()
    })), h.ZX = h.AttackedLX -= d, h.Ele.style.left = Math.floor(h.X -= d) + "px", g = 1)) : g = 1) : g = 1;
    h.PrivateAct && h.PrivateAct(h);
    return g
  },
  JudgeAttackH1: function() {
    var e = this,
      d = oZ.getHZ1(e.ZX - 20, e.R),
      f = e.id,
      c;
    if (d && d.Altitude == 1) {
      (!e.isAttacking ? e.AttackZombie(f, c = d.id) : e.AttackZombie(f, d.id, 1))
      return d
    }
  },
  getRaven: function() {
    this.getHit0(this, 40)
  },
  ZKind:-1,
  JudgeAttack: function() {
    var g = this,
      d = g.ZX,
      e = g.R + "_",
      f = GetC(d),
      h = oGd.$,
      a,
      c;
    (a = g.JudgeAttackH1()) || (c = g.JudgeLR(g, e, f, d, h) || g.JudgeSR(g, e, f, d, h)) ? (!g.isAttacking && (g.isAttacking = 1, g.EleBody.src = g.PicArr[g.AttackGif]), !a && g.NormalAttack(c[0], c[1])) :
    g.isAttacking && (g.isAttacking = 0, g.EleBody.src = g.PicArr[g.NormalGif])
  },
  JudgeAttackH: function() {
    var e = this,
      d = oZ.getZ0(e.ZX + 20, e.R),
      f = e.id,
      c;
    d && d.AttackedLX < oS.W && d.Altitude == 1 ? (!e.isAttacking ? (e.isAttacking = 1, e.EleBody.src = e.PicArr[e.AttackGif], e.AttackZombie(f, c = d.id)) : e.AttackZombie(f, d.id, 1)) :
      e.isAttacking && (e.isAttacking = 0, e.EleBody.src = e.PicArr[e.NormalGif])
  },
  JudgeLR: function(f, d, e, c, g) {
    return e > 10 || e < 1 ? false : function() {
      d += --e + "_";
      var h = 3,
        i;
      while (h--) {
        if (i = g[d + h]) {
          return i.AttackedRX >= c - 20 && i.AttackedLX <= c - 20 ? [f.id, i.id] : false
        }
      }
    }()
  },
  JudgeSR: function(f, d, e, c, g) {
    return e > 9 ? false : function() {
      d += e + "_";
      var h = 3,
        i;
      while (h--) {
        if (i = g[d + h]) {
          return i.AttackedRX >= c - 20 && i.AttackedLX <= c - 20 ? [f.id, i.id] : false
        }
      }
    }()
  },
  NormalAttack: function(d, c) {
    PlayAudio("zaji");
    oSym.addTask(125, function(f, e) {
      var h = $Z[f];
      var tp;
      for (i = -1; i <= 3; i++) {
        h && h.beAttacked && h.canWalk(h,f)&& ((d = $P[e]) && (tp = oGd.$[d.R + "_" + d.C + "_" + i]) && tp.getHurt(h, 1, 50))
      }
	h && h.beAttacked && h.canWalk(h,f)&&oSym.addTask(75, function(h) {
            $Z[f] && h.JudgeAttack()
          }, [h])
    }, [d, c]);
  },
  ExplosionDie: function() {
    this.NormalDie()
  },
  DisappearDie: function() {
    this.NormalDie(this)
  },
  getr: function(e, l, c) {
    if (c) {
      CZombies.prototype.getr(e, l)
    }
  },
  hasthrew: 0,
  PrivateAct: function(h) {
    var ImgLeft;
    h.canWalk(h, h.id) && !h.intowater && (oGd.$LF[h.R] == 2) && h.ZX < GetX(9) && h.ZX > GetX(0) && (SetStyle(h.EleBody, {
        top: "100px",
        clip: "rect(0,auto,200px,0)"
      }), h.intowater = true,
      $(h.Ele.FumeDoor) && ($(h.Ele.FumeDoor).style.top = "180px"),
      SetHidden(h.EleShadow), NewEle(a = h.id + "_splash", "div", "position:absolute;background:url(images/interface/splash.png);left:126px;top:" + (h.height - 88) + "px;width:97px;height:88px;over-flow:hidden", 0, h.Ele), ImgSpriter(a, h.id, [
          ["0 0", 9, 1],
          ["-97px 0", 9, 2],
          ["-194px 0", 9, 3],
          ["-291px 0", 9, 4],
          ["-388px 0", 9, 5],
          ["-485px 0", 9, 6],
          ["-582px 0", 9, 7],
          ["-679px 0", 9, -1]
        ], 0,
        function(i) {
          ClearChild($(i))
        }), PlayAudio("zombie_entering_water"));
    h.canWalk(h, h.id) && h.intowater && ((oGd.$LF[h.R] == 2 && (h.ZX > GetX(9) || h.ZX < GetX(0))) || oGd.$LF[h.R] != 2) && (SetStyle(h.EleBody, {
      top: "0px",
      clip: "rect(0,auto,300px,0)"
    }, SetVisible(h.EleShadow)), $(h.Ele.FumeDoor) && ($(h.Ele.FumeDoor).style.top = "80px"), h.intowater = false);
    if (h.jinyin) {
      var P = $(h.id);
       $(P.FumeDoor)&& (h.WalkDirection == h.check) && (
        SetStyle($(P.FumeDoor), {
          transform: !h.WalkDirection ? "rotateY(0deg)" : "rotateY(180deg)",
          left: !h.WalkDirection ? "200px" : "20px"
        }),
        h.check = h.WalkDirection ? 0 : 1);
    }
    h.canWalk(h, h.id) && h.hasthrew < h.throwImpnum && (GetC(h.ZX) > 3 || !h.PZ) && !h.isAttacking && (h.HP <= h.MaxHP * 0.5) && h.throwImp(h);
  },
  flycd:1000,
  jinyinAct: function(a) {
    a.num = a.Privatenum||Math.random() * 100;
    let z = a.Ele;
    z.FumeDoor = "Fume" + Math.random();
    let Sh = NewImg(z.FumeDoor, a.num >= 50 ? "images/interface/target.png" : "images/Plants/Blover/Blover.gif", "position:absolute;transform:" + (a.PZ ? "rotateY(0deg);" : "rotateY(180deg);") + "left:200px;top:80px", 0);
    z.appendChild(Sh);
    if (a.num >= 50) {
    let Z = oS.ZName;
      a.zl = [];
      for (i = 0; i < Z.length; i++) {
        Z[i].prototype.Lvl < 4 && Z[i].prototype.CanSelect && a.zl.push(Z[i]);
      }!a.zl.length && (a.zl = [oFlagZombie]);
      oSym.addTask(1000, function(b) {
        $Z[b.id] && b.hasthrew < b.throwImpnum && (oP.SetTimeoutAirdropZombie(5, 9, 1, b.zl, !b.PZ),
          oSym.addTask(1000, arguments.callee, [b]));
      }, [a]);
    } else {
      oSym.addTask(a.flycd, function(b) {
        $Z[b.id] && (b.Jump(b), oSym.addTask(b.flycd, arguments.callee, [b]));
      }, [a]);
    }
  },
  Jump: function(a) {
    a.Altitude = 4;
    a.isAttacking = 1;
    PlayAudio("zaji");
    a.FreeSetbodyTime = 1;
    SetHidden(a.EleShadow);
    a.EleBody.src = a.PicArr[a.AttackGif];
    var B;
    oSym.addTask(1,
      function(l, k, j, a, Dire, Img, ITop) {
        if (!$Z[a.id]) return;
        k = Dire ? Math.min(k + j, !a.intowater ? 0 : 100) : Math.max(k - j, B);
        SetStyle(l, {
          top: k + "px"
        });
        ITop = Dire ? Math.min(ITop + j, !a.intowater ? 80 : 180) : Math.max(ITop - j, -920);
        SetStyle(Img, {
          top: ITop + "px"
        });
        k == B && (Dire = 1, a.getr(a, !a.WalkDirection ? Math.round(Math.random() * 50 - 150) : Math.round(Math.random() * 100 + 50), 1), a.ChangeR({
          R: a.R,
          ar: [Math.ceil(Math.random() * oS.R)]
        }),a.EleBody.src = a.PicArr[a.AttackGif]);
        k != (!a.intowater ? 0 : 100) ? oSym.addTask(5, arguments.callee, [l, k, j, a, Dire, Img, ITop]) : (!a.intowater && SetVisible(a.EleShadow), a.FreeSetbodyTime = 0, a.Altitude = 1, a.EleBody.src = a.PicArr[a.NormalGif], a.isAttacking = 0)
      },
      [a.EleBody, parseInt(a.EleBody.style.top), -(B = -1000) * 0.05, a, 0, $(a.Ele.FumeDoor), parseInt($(a.Ele.FumeDoor).style.top)]);
  },
  PrivateDie: oScreenDoorZombie.prototype.PrivateDie,
  throwImp: function(g) {
    g.ChkActs = function() {
        return 1
      },
      g.ChkActs1 = function() {
        return 1
      },
      g.hasthrew += 1,
      g.EleBody.src = g.PicArr[g.throwImpGif], oSym.addTask(100,
        function(m, l) {
          var k = $Z[m];
          if (!k) {
            return
          }
          k.DieGif = k.jinyin&&k.num<50?11:k.ImplessDieGif;
          PlayAudio("ImpToLand");
          var AC = Math.max(GetC(k.ZX) - 4 * k.PZ, 3);
          oSym.addTask(100, ClearChild, [NewImg(0, k.PicArr[k.ImpToLandGif], "left:" + (GetX(AC) - 30) + "px;top:" + (k.pixelTop + 150) + "px;transform:" + (k.PZ ? "rotateY(0deg)" : "rotateY(180deg)") + ";z-index:" + k.zIndex, EDPZ)]);
          k && k.jinyin&&(k.num >= 50?ClearChild($(k.Ele.FumeDoor)):(k.HitAttack*=2,k.flycd*=0.5,k.Speed*=2.5,k.OSpeed*=2.5,PlayAudio("blover")));
          oSym.addTask(100, function(k) {
            CustomZombie(oImp, k.R, AC, k.PZ ? 0 : 1);
            k && (k.num>=50) && oP.SetTimeoutAirdropZombie(5, 9, 7, k.zl, !k.PZ)
          }, [k]);
          var j = CZombies.prototype;
          k.ChkActs = !k.WalkDirection ? j.ChkActs : j.ChkActs1;
          k.ChkActs1 = j.ChkActs1;
          k.EleBody.src = l;
        },
        [g.id, g.PicArr[[g.NormalGif = g.jinyin&&g.num<50?12:g.ImplessWalkGif, g.AttackGif = g.num<50?13:g.ImplessAttackGif][g.isAttacking]]])
  },
  SunNum: 325,
  EName: "oGargantuar",
  CName: "伽刚特尔",
  BodyType:2,
  Produce: '非常强力的僵尸<br>韧性：<font color="#FF0000">极高(3000)</font><br>特点：<font color="#FF0000">半血丢小鬼，砸击植物，免疫击退</font><br>精英形态一：<font color="#FF0000">背上标靶存在时不断空投僵尸，扔小鬼时空投五个僵尸</font><br>精英形态二：<font color="#FF0000">每隔一段时间跳到随机位置，丢小鬼后会加速</font><br>伽刚特尔自带的气场，是任何僵尸都无法比拟的，他是僵尸世界公认的偶像，是最成功之僵。只是他出道十几年以来一直有个老大难的问题：他还是没有女朋友！'
}),
	oNewspaperZombie = InheritO(OrnIIZombies, {
        EName: "oNewspaperZombie",
        CName: "读报僵尸",
        OrnHP: 800,
        Lvl: 5,
		HP:700,
		SunNum:175,
        LostPaperGif: 13,
        StandGif: 14,
        width: 216,
        height: 164,
		tasktime:25,
        beAttackedPointL: 60,
        beAttackedPointR: 130,
        LostPaperSpeed: 7.2,
		ZKind:-2,
        PicArr: (function() {
            var a = "images/Zombies/NewspaperZombie/";
            return ["images/Card/Zombies/NewspaperZombie.png", a + "0.gif", a + "HeadWalk1.gif", a + "HeadAttack1.gif", a + "LostHeadWalk1.gif", a + "LostHeadAttack1.gif", a + "HeadWalk0.gif", a + "HeadAttack0.gif", a + "LostHeadWalk0.gif", a + "LostHeadAttack0.gif", a + "Head.gif" + $Random, a + "Die.gif" + $Random, a + "BoomDie.gif" + $Random, a + "LostNewspaper.gif", a + "1.gif"]
        })(),
		PicArr2: (function() {
            var a = "images/Zombies/jinyinNewspaperZombie/";
            return ["images/Card/Zombies/NewspaperZombie.png","images/Zombies/NewspaperZombie/0.gif", a + "HeadWalk1.gif", a + "HeadAttack1.gif", a + "LostHeadWalk1.gif", a + "LostHeadAttack1.gif", a + "HeadWalk0.gif", a + "HeadWalk0.gif", a + "LostHeadWalk0.gif", a + "LostHeadWalk0.gif", "images/Zombies/NewspaperZombie/Head.gif" + $Random, a + "Die.gif" + $Random,"images/Zombies/NewspaperZombie/BoomDie.gif" + $Random, a + "LostNewspaper.gif", a + "1.gif"]
        })(),
        AudioArr: ["newspaper_rarrgh2"],
        Produce: '他的报纸只能提供"有限"的防御。<br>韧性：<font color="#FF0000">中（700）</font><br>精英形态一：破报进入假死状态，4.5s后狂暴并虚化（可被路灯花显形）<br>精英形态二：速度提升，破报犹豫时间变长(75%减伤)，发怒后碾压植物(25%减伤)，并使全场读报类僵尸解封<br>读报僵尸，他总幻想着有叱咤风云的能力，甚至为此付出实践，虽然他还是那个老头，但好歹取得了些成效',
        getShadow: function(a) {
            return "left:75px;top:" + (a.height - 25) + "px"
        },
        GoingDie: function(b) {
            var a = this;
                c = a.id;
            a.EleBody.src = b;
            oSym.addTask(200, ClearChild, [NewImg(0, a.PicArr[a.HeadGif] + Math.random(), "left:" + a.AttackedLX + "px;top:" + (a.pixelTop - 20) + "px;z-index:" + a.zIndex, EDPZ)]);
            a.beAttacked = 0;
            a.AutoReduceHP(c)
        },
        getHurtOrnLost: function(j, a, g, m, c, l, k, i) {
            var e = this;
            if (!e.beAttacked) {
                k && e.DisappearDie();
                return
            }
            var b = e.id,
                h = e.HP,
                d = e.PicArr,
                f = e.isAttacking;
            switch (true) {
                case (h -= g) < 1:
                    e.HP = 0;
                    e.NormalDie();
                    return;
                case h < 91:
                    e.HP = h;
                    e.GoingDie(d[[e.OrnLostHeadNormalGif, e.OrnLostHeadAttackGif][f]]);
                    return
            }
            e.HP = h;
            switch (m) {
                case -1:
                    e.getSlow(e, b, 1000);
                    break;
                case 1:
                    e.getFireball(e, b, a);
                    break;
                default:
                    !i && j == -1 && e.PlayNormalballAudio()
            }
            SetAlpha(e.EleBody, 50, 0.5);
            oSym.addTask(10,
                function(q) {
                    var n = $Z[q];
                    n && SetAlpha(n.EleBody, 100, 1)
                },
                [b])
        },
        getSnowPea: function(c, a, b) {
            PlayAudio("splat" + Math.floor(1 + Math.random() * 3));
            c.getHit0(c, a, b)
        },
		getFreezePea: function(c, a, b) {
            PlayAudio("splat" + Math.floor(1 + Math.random() * 3));
            c.getHit0(c, a, b)
        },
        getFirePea: function(f, b, e) {
            f.PlayFireballAudio();
            (f.FreeSlowTime || f.FreeFreezeTime) && (f.Speed = f.OSpeed, f.FreeSlowTime = 0, f.FreeFreezeTime = 0);
            f.Attack = 100;
            var d = f.AttackedLX,
                g = f.AttackedRX,
                a = oZ.getArZ(d, d + 40, f.R),
                c = a.length,
                h;
            while (c--) {
                (h = a[c]) != this && h.getFirePeaSputtering()
            }(f.HP -= b*f.jianshang) < f.BreakPoint ? (f.getFirePea = OrnNoneZombies.prototype.getFirePea, f.GoingDie(f.PicArr[[f.LostHeadGif, f.LostHeadAttackGif][f.isAttacking]]), f.getHit = f.getHit0 = f.getHit1 = f.getHit2 = f.getHit3 = function() {}) : (f.CheckOrnHP(f, f.id, f.OrnHP, b, f.PicArr, f.isAttacking, 0), f.SetAlpha(f, f.EleBody, 50, 0.5), oSym.addTask(10,
                function(j, i) {
                    (i = $Z[j]) && i.SetAlpha(i, i.EleBody, 100, 1)
                },
                [f.id]))
        },
        getHit0: function(c, a, b) {
			if(c.OrnHP+c.HP<=a*c.jianshang) return c.NormalDie();
            c.CheckOrnHP(c, c.id, c.OrnHP, a*c.jianshang, c.PicArr, c.isAttacking, 1), c.SetAlpha(c, c.EleBody, 50, 0.5), oSym.addTask(10,
                function(e, d) {
                    (d = $Z[e]) && d.SetAlpha(d, d.EleBody, 100, 1)
                },
                [c.id])
        },
        getHit1: function(b, a) {
            (b.HP -= a*b.jianshang) < b.BreakPoint ? (b.GoingDie(b.PicArr[[b.LostHeadGif, b.LostHeadAttackGif][b.isAttacking]]), b.getFirePea = OrnNoneZombies.prototype.getFirePea, b.getSnowPea = OrnNoneZombies.prototype.getSnowPea, b.getHit = b.getHit0 = b.getHit1 = b.getHit2 = b.getHit3 = function() {}) : (b.CheckOrnHP(b, b.id, b.OrnHP, a*b.jianshang, b.PicArr, b.isAttacking, 0), b.SetAlpha(b, b.EleBody, 50, 0.5), oSym.addTask(10,
                function(d, c) {
                    (c = $Z[d]) && c.SetAlpha(c, c.EleBody, 100, 1)
                },
                [b.id]))
        },
        getHit2: function(b, a) {
            (b.HP -= a*b.jianshang) < b.BreakPoint ? (b.GoingDie(b.PicArr[[b.LostHeadGif, b.LostHeadAttackGif][b.isAttacking]]), b.getFirePea = OrnNoneZombies.prototype.getFirePea, b.getSnowPea = OrnNoneZombies.prototype.getSnowPea, b.getHit = b.getHit0 = b.getHit1 = b.getHit2 = b.getHit3 = function() {}) : (b.SetAlpha(b, b.EleBody, 50, 0.5), oSym.addTask(10,
                function(d, c) {
                    (c = $Z[d]) && c.SetAlpha(c, c.EleBody, 100, 1)
                },
                [b.id]))
        },
        getHit3: function(b, a) {
            (b.HP -= a*b.jianshang) < b.BreakPoint ? (b.GoingDie(b.PicArr[[b.LostHeadGif, b.LostHeadAttackGif][b.isAttacking]]), b.getFirePea = OrnNoneZombies.prototype.getFirePea, b.getSnowPea = OrnNoneZombies.prototype.getSnowPea, b.getHit = b.getHit0 = b.getHit1 = b.getHit2 = b.getHit3 = function() {}) : (b.CheckOrnHP(b, b.id, b.OrnHP, a, b.PicArr, b.isAttacking, 0), b.SetAlpha(b, b.EleBody, 50, 0.5), oSym.addTask(10,
                function(d, c) {
                    (c = $Z[d]) && c.SetAlpha(c, c.EleBody, 100, 1)
                },
                [b.id]))
        },
		jinyinAct:function(a){
			a.num=a.Privatenum||Math.round(Math.random()*1+0);
			a.num?(a.LostPaperGif=a.DieGif,a.Ele.style.opacity=0.7):(
				a.tasktime*=0.5,a.OSpeed*=1.5,a.Speed*=1.5,a.LostPaperSpeed*=1.5,a.PicArr=a.PicArr2,a.EleBody.src=a.PicArr2[a.NormalGif],
				a.PrivateAct=function(a){
            if(!a.Ornaments){
				for(i=1;i<=3;i++){
                let p = oGd.$[a.R+"_"+GetC(a.ZX)+"_"+i];
                p && p.canEat&&a.beAttacked&&a.PZ&& p.getHurt(a,1,1000)
				}
            }
        })
		},
		JudgeHidden:function(h) {
                   var Num = 0;
                !h.xianxing ? (h.Altitude = 4,
                h.Ele.style.opacity = 0.1) : (h.Altitude = 1,
              h.Ele.style.opacity = 1);
            var a = h.R,
				PLeng=0,
              b = GetC(h.ZX);
            for (let i = a - 1; i <= a + 1; i++) {
              for (let l = b - 2; l <= b + 2; l++) {
                 oGd.$[i + "_" + l + "_" + "1"] && (oGd.$[i + "_" + l + "_" + "1"].EName== "oPlantern")&&(PLeng=1)
              }
            }
			h.xianxing=PLeng;
          },
	PrivateBirth:function(a){
		if(Math.random()*100<25){
		a.Speed=a.OSpeed=4;
    var z = a.Ele;
    z.SquashHeadId = "Squash" + Math.random();
    let squash = NewImg(z.SquashHeadId, "images/Plants/Squash/Squash.gif", "position:absolute;left:30px;top:-70px;", 0);
    z.appendChild(squash);
  a.PrivateAct=function(a) {
    let z = a.Ele;
    let s = $(z.SquashHeadId);
    if (!a.Ornaments) {
      return s&&ClearChild(s)
    }
    for (let i = 3; i >= 0; i--) {
      let p = oGd.$[a.R + "_" + GetC(a.ZX) + "_" + i];
      Z = oZ[a.PZ ? "getHZ1" : "getZ0"](a.ZX, a.R);
      if (a.canWalk(a,a.id)&&(p && p.canEat && a.PZ) || (Z && Z.beAttacked&&Z.Altitude==1)) {
        a.canHit = true;
      }
    }
    a.canHit && a.HitPlant(a);
  },
  a.PrivateDie=oSquashZombie.prototype.PrivateDie;
  a.HitPlant=function(a) {
    var z = a.Ele;
    var s = $(z.SquashHeadId);
    a.Ornaments&&(a.OrnHP=0,a.getHit0(a, 0));
    a.ChkActs = a.ChkActs1 = function() {
      return 1
    };
    EditImg(s, 0, "images/Plants/Squash/SquashAttack.gif", {
      left: "0px",
      top: "-50px"
    }, 0);
    oSym.addTask(60, function(a, s, Z) {
      let g = oZ[a.PZ ? "getArHZ" : "getArZ"](a.ZX - 60, a.ZX + 60, a.R),
        h = g.length;
      while (h--) {
        $Z[a.id] && g[h].getHit0(g[h], 1850, 0)
      }
      PlayAudio("gargantuar_thump");
      for (let i = 3; i >= 0; i--) {
        let p = oGd.$[a.R + "_" + GetC(a.ZX) + "_" + i];
        p && $Z[a.id] && p.getHurt(a, 3, 1850);
      }
      oSym.addTask(20, ClearChild, [s,$(a.Ele.FumeDoor)]);
    }, [a, s, Z]);
  }
		}
	},
        CheckOrnHP: function(g, h, d, c, f, b, a) {
            var e = OrnNoneZombies.prototype;
            (g.OrnHP = d -= c) < 1 && (a && (g.HP += d), g.ChkActs = function() {
                    return 1
                },
                g.ChkActs1 = function() {
                    return 1
                },
                g.EleBody.src = f[g.LostPaperGif] + $Random + Math.random(), g.Ornaments = 0, g.LostHeadGif = 8, g.LostHeadAttackGif = 9, g.getFirePea = e.getFirePea, g.getSnowPea = e.getSnowPea, g.getFreezePea = e.getFreezePea,g.getHit = g.getHit0 = g.getHit1 = g.getHit2 = g.getHit3 = e.getHit,g.jinyin&&!g.num&&(g.jianshang*=0.25),oSym.addTask(g.num?450:150*(1+g.jinyin),
                    function(m, l) {
                        var k = $Z[m];
                        if (!k) {
                            return
                        }
                        var j = CZombies.prototype,
                            i = k.OSpeed = k.LostPaperSpeed;
                        k.ChkActs =!k.WalkDirection?j.ChkActs:j.ChkActs1;
                        k.ChkActs1 = j.ChkActs1;
						k.tasktime*=0.25;
                        k.Speed && (k.Speed = !k.FreeSlowTime ? i : 0.5 * i);
                        if (!k.beAttacked) {
                            return
                        }
						if(k.jinyin&&!k.num){
							k.jianshang*=3;
							k.AKind=2;
							for (t in $Z){
								let u=$Z[t];
								u&&u.PZ==k.PZ&&(u.EName=="oNewspaperZombie"||u.EName=="oGatlingPeaZombie")&&u.Ornaments&&u.getHit0(u,u.OrnHP,0)//全场读报类僵尸解封
							}
						}
					k.num&&(k.PrivateAct=k.JudgeHidden);
                        !k.num&&PlayAudio("newspaper_rarrgh2");
                        k.EleBody.src = l;
                        k.JudgeAttack()
                    },
                    [h, f[[g.NormalGif = g.OrnLostNormalGif, g.AttackGif = g.OrnLostAttackGif][b]]]))
        }
    }),
oPogoZombie=InheritO(oZombie,{
EName:"oPogoZombie",
CName:"跳跳僵尸",
HP:600,
OSpeed:4.5,
Speed:4.5,
MaxTop:90,
width:180,
height:180,
Lvl:3,
LostPaperSpeed:4.5,
StandGif:1,
PicArr: (function() {
    var a = "images/Zombies/PogoZombie/";
    return ["images/Card/Zombies/ZombiesJump.png", a + "0.gif", a + "Jump.gif", a + "Jump.gif", a + "Walk.gif", a + "Attack.gif", oNewspaperZombie.prototype.PicArr[oNewspaperZombie.prototype.HeadGif], a + "Die.gif" + $Random, "images/Zombies/Zombie/BoomDie.gif" + $Random, a + "0.gif", oGarlic.prototype.PicArr[3],oGarlic.prototype.PicArr[4]]
  })(),
getShadow:function(c) {
    return "left:" + (c.beAttackedPointL - 10) + "px;top:" + (c.height-42) + "px;"
  },
Produce: '韧性：<font color="#FF0000">中(600)</font><br>精英形态一：<font color="#FF0000">大蒜，防具400血，防具存在时2秒换一次行</font><br>精英形态二：<font color="#FF0000">每隔一段时间召唤一个虚影代替自己行走，虚影一段时间后消失，消失时自身跳至虚影的位置，碾压自身格植物，并对周围植物造成250伤害</font></p>中年僵尸爱耍起',
TopNum:1,
PrivateJump:function(a){},
HitDown:function(a){
a.AttackGif=5;
a.NormalGif=4;
a.OrnLostNormalGif=a.NormalGif;
a.OrnLostAttackGif=a.AttackGif;
a.EleBody.src=a.PicArr[a.AttackGif];
a.EleBody.style.top="0px";
a.OSpeed=a.LostPaperSpeed;
a.Speed=a.LostPaperSpeed*(a.FreeSlowTime?0.5:1);
a.JudgeAttack=CZombies["prototype"][a.PZ?"JudgeAttack":"JudgeAttackH"];
a.NormalAttack=CZombies.prototype.NormalAttack;
a.AttackZombie=CZombies.prototype.AttackZombie;
a.Move=function(){};
a.NoPogo=true;
a.WalkToLadder=CZombies.prototype.WalkToLadder;
a.getFreeze=CZombies.prototype.getFreeze;
a.JudgeAttack();
},
NormalAttack:function(b,nul,jump){
oSym.addTask(this.tasktime,function(a){
if(!a)return;
a.EleBody.style.top="0px";
a.JumpRange=jump||180;
oSym.addTask(1,function(a,d,T){
if(!$Z[a.id])return;
if(oGd.$[a.R+"_"+GetC(a.ZX)+"_"+1]&&(oGd.$[a.R+"_"+GetC(a.ZX)+"_"+1].Stature>0|| oGd.$[a.R+"_"+GetC(a.ZX)+"_"+1].EName=="oBrains")&&a.PZ)return a.HitDown(a);
a.getr(a,a.WalkDirection?d:-d);
--T?oSym.addTask(1,arguments.callee,[a,d,T]):(a.PrivateJump(a),a.JudgeAttack())
},[a,a.JumpRange/(a.MaxTop/2),a.MaxTop/2])
},[$Z[b]])
},
AttackZombie:function(a){
$Z[a]&&$Z[a].NormalAttack(a)
},
PrivateDie:function(a){
a.EleBody&&(a.EleBody.style.top="0px");
a.jinyin&&ClearChild($(a.Ele.NutHead))
},
  GoingDie: function(d) {
    var c = this;
c.NormalDie(c);
c.GoingDieHead(c.id,c.PicArr,c);
  },
ShadowLiveTime:800,
BeShadow:function(a){
a.Altitude=4;
a.jianshang=0;//无敌
a.Ele.style.opacity=0.5;
a.HitDown=function(){};
oSym.addTask(a.ShadowLiveTime+(Math.random()*800-400),function(a){
$Z[a.id]&&a.DisappearDie();
},[a]);
a.PrivateDie=function(a){
a.masterZombie&&$Z[a.masterZombie.id]&&(a.masterZombie.Shadow=null,a.masterZombie.JumpZX=Math.abs(a.masterZombie.ZX-a.ZX));
};
a.EleBody.style.top="0px";
a.Move(a.EleBody,0,a.MaxTop)
},
getFreeze:function(){},
WalkToLadder:function(){},
Move:function(a,OTop,MaxTop){
var self=this;
oSym.addTask(1,function(a,OTop,MaxTop,T){
if(!$Z[self.id]||!a||self.NoPogo)return;
T > OTop && (self.TopNum = 1),T < -MaxTop && (self.TopNum = 0);
self.TopNum?(T-=2):(T+=2);
a.style.top=T+"px";
$Z[self.id]&&self.beAttacked&&oSym.addTask(1,arguments.callee,[a,OTop,MaxTop,T])
},[a,OTop,MaxTop,parseInt(a.style.top)])
},
OrnLeft:80,
OrnTop:12,
SunNum:150,
Boom:function(){},
jinyinAct:function(c){
c.num=c.Privatenum||Math.random()*100;
if(c.num<50){
      var z = $(c.id);
      z.NutHead = "Nut" + Math.random();
      var Nut = NewImg(z.NutHead, oGarlic.prototype.PicArr[2], "position:absolute;transform:rotateY(180deg);left:" + c.OrnLeft + "px;top:" + c.OrnTop + "px;", 0);				  c.getHit=c.getHit0=c.getHit1=c.getHit2=c.getHit3= function(c,d){
OrnIZombies.prototype.getHit0(c,d);
c.OrnHP<1&&(ClearChild($(c.Ele.NutHead)),c.checkHP=function(){});
};
c.PrivateJump=function(c){c.Ornaments&&c.ChangeR(c)};
z.appendChild(Nut);
c.OrnLostNormalGif=c.NormalGif;
c.OrnLostAttackGif=c.AttackGif;
      c.Ornaments=1;
      c.OrnHP=400*c.level;
      c.MaxOrnHP=c.OrnHP;
      c.OrnBreakPoint1 = c.MaxOrnHP * 0.66;
      c.OrnBreakPoint2 = c.MaxOrnHP * 0.33;
      c.OrnBreakGif1=10;
      c.OrnBreakGif2=11;
      c.Move(Nut,c.OrnLeft,c.MaxTop-c.OrnTop);
	  c.PrivateAct=oWallNutZombie.prototype.PrivateAct;
	  c.checkHP=oWallNutZombie.prototype.checkHP;
      oSym.addTask(50,function(c){
      $Z[c.id]&&c.Ornaments&&(c.ChangeR(c),oSym.addTask(200,arguments.callee,[c]))
      },[c])
}else{
c.ReadyJump=function(a){
  a.isAttacking=1;
  a.Shadow=CustomZombie(oPogoZombie,a.R,GetC(a.ZX)+1,!a.PZ);
  a.Shadow.PrivateBirth=a.BeShadow;
  a.Shadow.jinyinnum=0;
  a.Shadow.masterZombie=a;
};
c.PrivateJump=function(a){
PlayAudio("bowlingimpact");
for(i=Math.min(9,Math.max(GetC(a.ZX)-1,1));i<=Math.max(Math.min(GetC(a.ZX)+1,9),1);i++){
  for(let k = 0;k <= 3;k++){
	var P=oGd.$[a.R+"_"+i+"_"+k];
	a.PZ&&P&&P.getHurt(P,3,(i==GetC(a.ZX)?1400:250)*a.level)
}
}
var Z=oZ[a.PZ?"getArHZ":"getArZ"](a.ZX-100,a.ZX+100,a.R);
    Zl=Z.length;
    while(Zl--){
        Z[Zl].getHit0(Z[Zl],a.level*250);
    }
var Z=oZ[a.PZ?"getArHZ":"getArZ"](a.ZX-20,a.ZX+40,a.R);
    Zl=Z.length;
    while(Zl--){
        Z[Zl].getHit0(Z[Zl],a.level*1150);
    }
};
c.PrivateDie=function(a){
	a.Shadow&&$Z[a.Shadow.id]&&a.Shadow.DisappearDie();
};
c.PrivateAct=function(a){
if(a.NoPogo)return;
a.isAttacking?a.JumpZX&&(a.NormalAttack(a.id,0,a.JumpZX),a.JumpZX=0):!a.Shadow&&GetC(a.ZX)<9&&a.ReadyJump(a)
}
}
},
PrivateBirth:function(a){
a.EleBody.style.top="0px";
a.Move(a.EleBody,0,a.MaxTop)
}
});
}
},
SelectCard = function(c) {
	PlayAudio("tap");
	var h = $("Card" + c).childNodes,
	f = h[0],
	b = ArPCard[c],
	i = b.PName.prototype,
	g,
	a,
	j,
	e = $("btnOK");
	if (!b.Select) {
		if (! (ArPCard.SelNum |= 0)) {
			e.disabled = "";
			e.style.color = "#FC6"
		} else {
			if (ArPCard.SelNum > 9) {
				return
			}
		}++ArPCard.SelNum;
		b.Select = 1;
		oS.StaticCard && (g = NewEle("dCard" + c, "div", "", {
			onclick: function() {
				SelectCard(c)
			}
		},
		$("dCardList")), NewImg(0, f.src, "width:100px;height:120px", g), innerText(NewEle("sSunNum" + c, "span", 0, 0, g), i.SunNum), f.style.top = "-42px")
	} else {
		b.Select = 0; ! --ArPCard.SelNum && (e.disabled = "disabled", e.style.color = "#888"); (g = $("dCard" + c)).onclick = null;
		ClearChild(g.firstChild, g.childNodes[1], g.lastChild, g);
		f.style.top = 0
	}
},
ResetSelectCard = function() {
	var b, a = $("btnOK");
	for (b in ArPCard) {
		ArPCard[b].Select && SelectCard(b)
	}
	a.disabled = "disalbed";
	a.style.color = "#888"
},
LetsGO = function() {
	var e = $("dCardList"),
	g = 0,
	k = e.childNodes.length,
	f,
	h,
	l,
	c,
	j,
	a,
	b = document.body;
	SetStyle($("dTop"), {
		left: "105px",
		top: 0
	});
	e.style.left = 0;
	SetVisible(e);
	while (g < k) { (function(d) {
			f = (j = e.childNodes[d]).id.substr(5);
			l = (h = ArPCard[f].PName).prototype;
			j.onclick = function(i) {
				ChosePlant(i, d)
			};
			j.onmouseover = function() {
				SetVisible($("dTitle"));
				ViewPlantTitle(oS.MCID = d)
			};
			j.onmouseout = function() {
				SetHidden($("dTitle"))
			};
			j.firstChild.style.top = "-60px"; (a = j.lastChild).id = "sSunNum" + d;
			innerText(a, l.SunNum);
			ArCard.push({
				DID: j.id,
				CDReady: 0,
				SunReady: 0,
				PName: h
			})
		})(g++)
	}
	b.onkeydown = function(d) {
		GroundOnkeydown(d)
	};
	b.onmousedown = function(d) {
		GroundOnmousedown(d)
	};
	b.onmousemove = function(d) {
		GroundOnmousemove(d)
	};
	SetVisible(e); ! oS.BrainsNum && CustomSpecial(oBrains, oS.R - 1, -2); (oS.StartGame ||
	function() {
		StopMusic();
		PlayMusic(oS.LoadMusic = oS.StartGameMusic);
		SetVisible($("tdShovel"), $("dFlagMeter"), $("dTop"));
		oS.InitLawnMower();
		PrepareGrowPlants(function() {
			oP.Monitor(oS.Monitor, oS.UserDefinedFlagFunc);
			BeginCool();
			oS.DKind && AutoProduceSun(25);
			oSym.addTask(1500,
			function() {
				oP.AddZombiesFlag();
				SetVisible($("dFlagMeterContent"))
			},
			[])
		})
	})();
	oS.StartTime = oSym.Now
},
ViewPlantTitle = function(b) {
	var f = $("dTitle"),
	e = ArCard[b],
	c = e.PName.prototype,
	a = c.CName; ! oS.CardKind && (a += "<br>冷却时间:" + c.coolTime + "秒<br>" + c.Tooltip, !e.CDReady && (a += '<br><span style="color:#F00">正在重新装填中...</span>')); ! e.SunReady && (a += '<br><span style="color:#F00">阳光不足!</span>');
	f.innerHTML = a;
	SetStyle(f, {
		top: 60 * b + "px",
		left: (EDAlloffsetLeft + 100) + "px"
	})
},
BeginCool = function() {
	var b = ArCard.length,
	c, d, a, e;
	while (b--) {
		a = (c = (d = ArCard[b]).PName.prototype).coolTime;
		e = c.SunNum;
		switch (a) {
		case 0:
		case 7.5:
			d.CDReady = 1;
			e <= oS.SunNum && (d.SunReady = 1, $(d.DID).childNodes[0].style.top = "0");
			break;
		case 30:
			DoCoolTimer(b, 20);
			break;
		default:
			DoCoolTimer(b, 35)
		}
	}
},
ImmediatelyCool = function() {
	var b = ArCard.length,
	c, d, a, e;
	while (b--) {
		a = (c = (d = ArCard[b]).PName.prototype).coolTime;
		e = c.SunNum;
		d.CDReady = 1;
		d.SunReady = 1;
		$(d.DID).childNodes[0].style.top = 0
	}
},
MonitorCard = function(d) {
	var b = ArCard.length,
	c, a = Number(ESSunNum.innerHTML);
	a != oS.SunNum && (oS.SunNum = Math.min(a, oS.SunNum));
	if (oS.Chose < 1) {
		while (b--) { (c = (d = ArCard[b]).PName.prototype).SunNum > oS.SunNum ? (d.SunReady && (d.SunReady = 0), $(d.DID).childNodes[0].style.top = "-60px") : (!d.SunReady && (d.SunReady = 1), d.CDReady && ($(d.DID).childNodes[0].style.top = 0))
		}
	} else {
		while (b--) { (c = (d = ArCard[b]).PName.prototype).SunNum > oS.SunNum ? d.SunReady && (d.SunReady = 0) : !d.SunReady && (d.SunReady = 1)
		}
	}
	ViewPlantTitle(oS.MCID)
},
DoCoolTimer = function(c, b) {
	var a = $(ArCard[c].DID);
	NewEle("dCD1" + c, "span", "position:absolute;left:22px;top:22px;font-size:18px;font-weight:500;font-family:Verdana;color:#000", "", a);
	NewEle("dCD2" + c, "span", "position:absolute;left:20px;top:20px;font-size:18px;font-weight:500;font-family:Verdana;color:#FF0", "", a); (function(d, e) {
		d > 0 ? (innerText($("dCD1" + e), d), innerText($("dCD2" + e), d), oSym.addTask(50, arguments.callee, [(d - 0.5).toFixed(1), e])) : (ClearChild($("dCD1" + e), $("dCD2" + e)), ArCard[e].CDReady = 1, MonitorCard())
	})(b, c)
},
ChosePlant = function(h, d) {
	PlayAudio("seedlift");
	var g = ArCard[oS.ChoseCard = d];
	if (! (g.CDReady && g.SunReady)) {
		return
	}
	h = window.event || h;
	var b = h.clientX - EDAlloffsetLeft + EBody.scrollLeft || EElement.scrollLeft,
	a = h.clientY + EBody.scrollTop || EElement.scrollTop,
	j = g.PName.prototype,
	e = ArCard.length,
	f, c = j.PicArr;
	oS.Chose = 1; ! oS.CardKind ? EditImg(NewImg("MovePlant", c[j.StaticGif], "left:" + b - 0.5 * (j.beAttackedPointL + j.beAttackedPointR) + "px;top:" + a + 20 - j.height + "px;z-index:254", EDAll).cloneNode(false), "MovePlantAlpha", "", {
		visibility: "hidden",
		filter: "alpha(opacity=40)",
		opacity: 0.4,
		zIndex: 30
	},
	EDAll) : (NewImg("MovePlant", j.PicArr[j.StandGif], "left:" + (b - 0.5 * (j.beAttackedPointL + j.beAttackedPointR)) + "px;top:" + (a + 20 - j.height) + "px;z-index:254", EDAll), NewImg("MovePlantAlpha", j.PicArr[j.StandGif], "visibility:hidden;filter:alpha(opacity=40);opacity:0.4;z-index:30", EDAll));
	while (e--) {
		$(ArCard[e].DID).childNodes[0].style.top = "-60px"
	}
	SetHidden($("dTitle"));
	GroundOnmousemove = GroundOnmousemove1
},
CancelPlant = function() {
	ClearChild($("MovePlant"), $("MovePlantAlpha"));
	oS.Chose = 0;
	MonitorCard();
	GroundOnmousemove = function() {}
},
ShovelPlant = function(a) {
	PlayAudio("plant2");
	var b = a[0],
	c = a[1];
	c && (c.PKind || !(b[1] || b[2])) && (c.Die(), oS.MPID = "");
	CancelShovel()
},
ChoseShovel = function(a) {
	PlayAudio("shovel");
	WhichMouseButton(a) < 2 && (SetHidden($("imgShovel")), NewImg("tShovel", "images/interface/Shovel.png", "left:" + (a.clientX - 10) + "px;top:" + (a.clientY + document.body.scrollTop - 17) + "px;z-index:25", EDAll), oS.Chose = -1, GroundOnmousemove = GroundOnmousemove2, StopBubble(a))
},
CancelShovel = function(a) {
	var b = oS.MPID;
	ClearChild($("tShovel"));
	oS.Chose = 0;
	SetVisible($("imgShovel"));
	b && SetAlpha($(b).childNodes[1], 100, 1);
	GroundOnmousemove = function() {}
},
StopBubble = function(a) {
	window.event ? event.cancelBubble = true: a.stopPropagation()
},
/*GrowPlant = function(l, d, c, e, b) {
	var j = oS.ChoseCard,
	f = ArCard[j],
	h = f.PName,
	k = h.prototype,
	i = k.coolTime,
	a,
	g = oGd.$LF[e];
	k.CanGrow(l, e, b) && (PlayAudio(g != 2 ? "plant" + Math.floor(1 + Math.random() * 2) : "plant_water"), !oS.CardKind ? (new h).Birth(d, c, e, b, l) : asyncInnerHTML((a = new h).CustomBirth(e, b, 0, "auto"),
	function(n, m) {
		EDPZ.appendChild(n);
		m.Birth()
	},
	a), innerText(ESSunNum, oS.SunNum -= k.SunNum), i && (f.CDReady = 0, DoCoolTimer(j, k.coolTime)), oSym.addTask(20, SetHidden, [SetStyle(g != 2 ? $("imgGrowSoil") : $("imgGrowSpray"), {
		left: d - 30 + "px",
		top: c - 30 + "px",
		zIndex: 3 * e + 1,
		visibility: "visible"
	})]));
	CancelPlant()
},*/
GrowPlant = function (l, d, c, e, b) { // 推荐换成如下种植函数，可以适配未重写关的 GrowPlant，还支持流星雨卡槽
	var j = oS.ChoseCard, f = ArCard[j], h = f.PName, k = h.prototype, i = k.coolTime, a, g = oGd.$LF[e], o = f.Kind, s = (k.name == "Plants");
	k.CanGrow(l, e, b) && (PlayAudio(g != 2 ? "plant" + Math.floor(1 + Math.random() * 2) : "plant_water"), s ? (new h).Birth(d, c, e, b, l) : asyncInnerHTML((a = new h).CustomBirth(e, b, 0, "auto"), function(n, m) {
		EDPZ.appendChild(n), m.Birth();
	}, a), o ? (delete ArCard[j], ClearChild($(j))) : (innerText(ESSunNum, oS.SunNum -= k.SunNum), i && (f.CDReady = 0, DoCoolTimer(j, k.coolTime))), oSym.addTask(20, SetHidden, [SetStyle(g != 2 ? $("imgGrowSoil") : $("imgGrowSpray"), {
		left: d - 30 + "px",
		top: c - 30 + "px",
		zIndex: 3 * e + 1,
		visibility: "visible"
	})]));
	CancelPlant();
},

//20231009种子雨
AppearCard = function (h, f, e, a, t) { // x, y, 植物id, 移动卡槽类型, 消失时间（默认 15s）
	var b, d, g = "dCard" + Math.random(), c = "opacity:1;width:100px;height:120px;cursor:pointer;clip:rect(auto,auto,60px,auto);left:" + h + "px;top:-1000", t = t || 1500;

	if (a) d = 0, oSym.addTask(1, MoveDropCard, [g, f, t]); // 从天而降，反之抛物线掉落
	else d = f - 15 - 20, c += ";top:" + d + "px", oSym.addTask(1, DisappearCard, [g, t]), oSym.addTask(1,function(q,p,n,j,l,k,m,i){if(ArCard[q]&&$(q)){SetStyle($(q),{left:(p=p+j*k)+"px",top:(n=n+Number(l[0]))+"px"});l.shift();--m;m>0&&((l.length==0)&&(l=[8,16,24,32]),oSym.addTask(i,arguments.callee,[q,p,n,j,l,k,m,++i]))}},[g,h,d,Math.floor(Math.random()*4),[-32,-24,-16,-8],[-1,1][Math.floor(Math.random()*2)],8,2]); // 开始记时，确定抛物线，与阳光部分相似故压缩

	ArCard[g] = { DID: g, PName: e, PixelTop: 600, CDReady: 1, SunReady: 1, top: d, HasChosen: false, Kind: 1 }; // 生成卡片数据，是否被点击过
	NewImg(g, e.prototype.PicArr[e.prototype.CardGif], c, $("dCardList"), { // 生成卡片 ele
		onclick: function (g) { 
			var self = this, style = self.style, id = self.id; ClearChild($("MovePlant"), $("MovePlantAlpha")), CancelPlant(), style && (style.opacity = 0.5), ChosePlant(g, id), ArCard[id] && (ArCard[id].HasChosen = true);
		} 
	});
}, MoveDropCard = function (c, b, t) { // 掉落目标
	var a = ArCard[c], ele = $(c); a && ele && ((!a.HasChosen && a.top < b - 52) ? (ele.style.top = (a.top += 2) + "px", oSym.addTask(5, MoveDropCard, [c, b, t])) : DisappearCard(c, t));
}, DisappearCard = function (d, r) {
	var q = 5, e = $(d), f = function (t) {
		switch (true) {
			case !ArCard[d] || !e: return; // 卡片已经消失，不做处理
			case oS.Chose == 1 && oS.ChoseCard == d: break; // 选中
			case t > 500: e.style.opacity = 1; break; // 未到闪烁时间
			case t > 0: e.style.opacity = [1, 0.5][Math.ceil(t / 50) % 2]; break; // 闪烁
			default: delete ArCard[d], ClearChild(e); return;
		}
		e = $(d), oSym.addTask(q, arguments.callee, [t - q]);
	}; f(r);
},

AutoProduceSun = function(a) {
	AppearSun(GetX(Math.floor(1 + Math.random() * oS.C)), GetY(Math.floor(1 + Math.random() * oS.R)), a, 1);
	oSym.addTask(Math.floor(9 + Math.random() * 3) * 100, AutoProduceSun, [a])
},
AppearSun = function(h, f, e, a) {
	var b, d, g = "Sun" + Math.random(),
	c = "cursor:pointer;z-index:25;filter:alpha(opacity=80);opacity:0.8;left:" + h + "px;";
	switch (e) {
	case 25:
		c += "width:78px;height:78px";
		b = 39;
		break;
	case 15:
		c += "width:46px;height:46px";
		b = 23;
		break;
	default:
		c += "width:100px;height:100px";
		b = 55
	}
	a ? (d = 0, oSym.addTask(10, MoveDropSun, [g, f])) : (d = f - b - 20, c += ";top:" + d + "px", oSym.addTask(1,
	function(q, p, n, j, l, k, m, i) {
		if (ArSun[q] && ArSun[q].C) {
			SetStyle($(q), {
				left: (p = p + j * k) + "px",
				top: (n = n + Number(l[0])) + "px"
			});
			l.shift(); --m;
			m > 0 && ((l.length == 0) && (l = [8, 16, 24, 32]), oSym.addTask(i, arguments.callee, [q, p, n, j, l, k, m, ++i]))
		}
	},
	[g, h, d, Math.floor(Math.random() * 4), [ - 32, -24, -16, -8], [ - 1, 1][Math.floor(Math.random() * 2)], 8, 2]), oSym.addTask(800, DisappearSun, [g], 3));
	ArSun[g] = {
		id: g,
		N: e,
		C: 1,
		left: h,
		top: d
	};
	NewImg(g, "images/interface/Sun.gif", c, EDAll, {
		onclick: function() {
			ClickSun(this.id)
		}
	});
	oS.AutoSun && oSym.addTask(100, ClickSun, [g])
},
MoveDropSun = function(c, b) {
	var a = ArSun[c];
	a && a.C && (a.top < b - 53 ? ($(c).style.top = (a.top += 3) + "px", oSym.addTask(5, MoveDropSun, [c, b])) : oSym.addTask(800, DisappearSun, [c]))
},
DisappearSun = function(b) {
	var a = ArSun[b];
	a && a.C && (delete ArSun[b], ClearChild($(b)))
},
ClickSun = function(b) {
	PlayAudio("points");
	var a = ArSun[b];
	a && a.C && (a.C = 0, oSym.addTask(0, MoveClickSun, [b]))
},
MoveClickSun = function(b) {
	var a = 15,
	c = ArSun[b],
	e = 85,
	i = -20,
	d = c.left,
	h = c.top,
	g = Math.round((d - e) / a),
	f = Math.round((h - i) / a); (function(k, l, n, s, m, r, j, q, p) { (m -= q) > n ? (SetStyle($(k), {
			left: m + "px",
			top: (r -= p) + "px"
		}), oSym.addTask(j, arguments.callee, [k, l, n, s, m, r, j += 0.3, q, p])) : (SetStyle($(k), {
			left: n + "px",
			top: s + "px"
		}), Number(ESSunNum.innerHTML) != oS.SunNum && (oS.SunNum = Math.min(Number(ESSunNum.innerHTML), oS.SunNum)), innerText(ESSunNum, oS.SunNum = Math.min(oS.SunNum + l.N, oS.MaxSunNum)), MonitorCard(), delete ArSun[k], oSym.addTask(20, ClearChild, [$(k)]))
	})(b, c, e, i, d, h, 1, g, f)
},
AutoClickSun = function() {
	var a, b;
	for (b in ArSun) {
		ArSun[b].C && ClickSun(b)
	}
},
ShowLargeWave = function(a) {
	PlayAudio("hugewave");
	NewImg("LargeWave", "images/interface/LargeWave.gif", "left:71px;top:249px;width:858px;height:102px;z-index:50", EDAll);
	oSym.addTask(4,
	function(b, c, d) {
		SetStyle($("LargeWave"), {
			width: (b -= 57.2) + "px",
			height: (c -= 6.8) + "px",
			left: 500 - b * 0.5 + "px",
			top: 300 - c * 0.5 + "px"
		});
		b > 286 ? oSym.addTask(4, arguments.callee, [b, c, d]) : (oSym.addTask(460,
		function() {
			ClearChild($("LargeWave"))
		},
		[]), d && d())
	},
	[858, 102, a])
},
ShowFinalWave = function() {
	var a = function(b) {
		PlayAudio("finalwave");
		NewImg("FinalWave", "images/interface/FinalWave.gif", "left:122px;top:194px;width:756px;height:213px;z-index:50", EDAll);
		oSym.addTask(4,
		function(c, e, d) {
			SetStyle($("FinalWave"), {
				width: (c -= 50.4) + "px",
				height: (e -= 14.2) + "px",
				left: 500 - c * 0.5 + "px",
				top: 300 - e * 0.5 + "px"
			});
			c > 252 ? oSym.addTask(4, arguments.callee, [c, e, d]) : oSym.addTask(d,
			function() {
				ClearChild($("FinalWave"))
			},
			[])
		},
		[756, 213, b])
	}; (oP.FlagNum in oS.LargeWaveFlag) ? ShowLargeWave(function() {
		oSym.addTask(560, a, [150])
	}) : a(500)
},
GameOver = function(a) {
	AllAudioStop(); ! a ? (PlayAudio("scream"), NewImg("iGameOver", "images/interface/ZombiesWon.png", "width:900px;height:600px;z-index:255", EDAll, {
		onclick: function() {
			SelectModal(oS.Lvl)
		}
	})) : (PlayAudio("losemusic", false), SetHidden($("dLoginDataHTML")), $("dMsgFailed").innerHTML = a + '<p><p><span style="color:#10AE08">点击重新开始</span>', $("dMsgFailed").onclick = function() {
		SetNone($("dSurface"), $("dShowMsgLogin"), $("dMsgFailed"));
		SelectModal(oS.Lvl);
		$("dMsgFailed").onclick = null;
		SetVisible($("dLoginDataHTML"));
	},
	SetBlock($("dSurface"), $("dShowMsgLogin"), $("dMsgFailed")));
	oSym.Stop()
},
PrepareGrowPlants = function(a) {
	var b = function() {
		PlayAudio("readysetplant");
		oSym.addTask(60,
		function(d, c) {
			var e = d.style;
			e.backgroundPosition = "0 -108px";
			oSym.addTask(40,
			function(g, h, f) {
				h.backgroundPosition = "0 -216px";
				oSym.addTask(100,
				function(j, i) {
					ClearChild(j);
					i()
				},
				[g, f])
			},
			[d, e, c])
		},
		[NewEle(0, "div", "position:absolute;overflow:hidden;background:url(images/interface/PrepareGrowPlants.png) no-repeat;width:255px;height:108px;z-index:50;left:" + (oS.W * 0.5 - 77) + "px;top:" + (oS.H * 0.5 - 54) + "px", 0, EDAll), a])
	};
	oS.HaveFog ? oGd.MoveFogLeft(b) : b()
},
CustomPlants = function(b, a, c) { (new ArCard[b].PName).Birth(GetX(c), GetY(a), a, c, [])
},
 CustomZombie= function(h, e, b, z){
	 ++oP.NumZombies;
        asyncInnerHTML((a = new h).CustomBirth(e, b, 0, "auto"), function(n, m) {
            EDPZ.appendChild(n);
            m.Birth();
            z && m.bedevil(m);
            //document.write()
        }, a);
	 return a;
    }, 
CustomSpecial = function(c, b, d, a) {
	var id;
	(id=new c).Birth(GetX(d), GetY(b), b, d, [], a);
	return id
},
CheckAutoSun = function(a) {
	var b = a.checked ? 1 : 0;
	b != oS.AutoSun && (addCookie("JSPVZAutoSun", oS.AutoSun = b), b && AutoClickSun())
},
GetNewCard = function(a, b, c) {
	AllAudioStop();
	PlayAudio("winmusic");
	oSym.Clear(); (SetStyle(a, {
		left: "350px",
		top: "131px",
		width: "200px",
		height: "240px",
		clip: "rect(0,auto,120px,0)",
		cursor: "default"
	})).onclick = null;
	oSym.Init(function(d, e) {++d < 100 ? (SetAlpha(e, d, d * 0.01), oSym.addTask(4, arguments.callee, [d, e])) : function() {
			StopAudio("winmusic");
			PlayAudio("plantsgarden", true);
			SetHidden(EDAll, $("dTop"));
			var f = b.prototype;
			$("iNewPlantCard").src = f.PicArr[f.StaticGif];
			$("iNewPlantCard").style.marginTop = 180 - f.height + "px";
			innerText($("dNewPlantName"), f.CName);
			$("dNewPlantTooltip").innerHTML = f.Tooltip;
			$("btnNextLevel").onclick = function() {
				StopAudio("plantsgarden");
				SelectModal(c)
			};
			SetStyle($("dNewPlant"), {
				visibility: "visible",
				zIndex: 255
			})
		} ()
	},
	[0, $("DivA")])
},
getCookie1 = function(b, g) {
	var d = document.cookie,
	f = d.split(";"),
	c = f.length,
	a,
	e,
	h;
	while (c--) {
		h = (a = f[c]).split("=");
		if (h[0].replace(" ", "") == b) {
			if ((e = h.length) == 2) {
				return unescape(h[1])
			} else {
				h.shift();
				h = h.join("=").split("&");
				if (g == undefined) {
					return unescape(h)
				} else {
					e = h.length;
					while (e--) {
						if ((a = h[e].split("="))[0].replace(" ", "") == g) {
							return (unescape(a[1]))
						}
					}
				}
			}
		}
	}
	return 0
},
getCookie = function(b) {
	var a = document.cookie.match(new RegExp("(^| )" + b + "=([^;]*)(;|$)"));
	if (a != null) {
		return unescape(a[2])
	}
	return 0
},
addCookie = function(b, d, e) {
	var c = b + "=" + escape(d);
	if (e) {
		var a = new Date();
		a.setTime(a.getTime + e * 3600 * 1000);
		c += ";expire=" + a.toGMTString()
	}
	document.cookie = c
},
deleteCookie = function(a) {
	document.cookie = a + "=0;"
},
WordUTF8 = '<div id="dLogo" style="position:absolute;width:900px;height:600px;z-index:1"><div id="LogoWord" style="position:absolute;color:#FF0;top:285px;width:100%;height:140px"><span style="position:absolute;width:135px;height:100%;left:400px;top:0;cursor:pointer" onclick="PlayAudio(\'gravebutton\');SetBlock($(\'dSurface\'),$(\'iSurfaceBackground\'));ShowNameDiv()"></span><div style="position:absolute;font-size:13px;left:610px;text-align:center;width:140px;top:110px;line-height:1.6;font-weight:bold"><span style="cursor:pointer"><span id="sTime" style="cursor:pointer">(v12.08.15.1500)</span></span></div></div><div style="position:absolute;width:155px;height:110px;left:600px;top:340px;cursor:pointer;z-index:300" onclick="SetVisible($(\'dProcess\'))"></div><div id="dBalloonZombie"><img src="images/interface/balloon_zombie32.png"></div></div>',
ShowNameDiv = function() {
	oSym.Start();
},
/*
GotoAuthorWebsite = function(b) {
	PlayAudio("tap");
	var a = "http://" + $User.AuthorWebsite;
	confirm("您所玩的网站非游戏官方网站，不支持" + b + "\n\n请到作者网站 " + a + " 登录！\n\n\n点“确定”将跳转到作者网站\n\n点“取消”将继续停留在当前网站") && (location.href = a)
},
ShowLoginDiv = function() {
	$User.isAuthorWebsite ? (PlayAudio("tap"), SetBlock($("dShowMsgLogin"))) : GotoAuthorWebsite("登录和保存功能")
},
GameLogin = function(h) {
	if (!CheckLogin(h)) {
		return (alert("用户名只能输入3-10个中文、字母、数字、下划线\n\n密码只能输入6-20个字母+数字"))
	}
	var a, g, f, b = $User.Visitor,
	e = $User.Server,
	d = e.List,
	c;
	if (!h && $("txtName").value == b.UserName) {
		return (alert("你已经登录!"))
	}
	SetVisible($("dLoadUserName"));
	SetNone($('dShowMsgLogin'))
	//SetHidden($("dLoginButton"), $("dRegButton"));
	ClearChild($("JSPVZAjax"));
	NewEle("JSPVZAjax", "script", 0, {
		src: "asp/User" + (h ? "Reg": "Login") + ".asp?l=" + escape(oS.LevelName) + "&un=" + $("txtName").value + '&mp='+ MD5($('txtPass').value + 'jspvz'),
		type: "text/javascript"
	},
	document.body);
	$("txtName").value=$('txtPass').value='';
},
GameLogout = function() {
},
CheckLogin = function(inx) {
},
*/
SelectModal = function(g) {
	HiddenLevel();
	HiddenMiniGame(1);
	HiddenRiddleGame(1);
	AllAudioStop();
	PausedAudioArr = [];
	g == undefined && (g = $User.Visitor.Progress);
	if (g > 44) {
		alert("本关卡暂未开放！");
		SelectModal(0);
		return
	}
	oS.LvlClearFunc && oS.LvlClearFunc();
	var b = oS.GlobalVariables,
	c = oS.LvlVariables,
	e = oS.SelfVariables,
	a = window,
	d;
	for (d in b) {
		a[d] = b[d]
	}
	for (d in c) {
		a[d] = null
	}
	for (d = e.length; d--; delete oS[e[d]]) {}
	for (d in $Pn) {
		$Pn[d] = null
	}
	oS.GlobalVariables = {};
	oS.LvlVariables = {};
	oS.SelfVariables.length = 0;
	SetHidden($("dCardList"), $("tGround"), $("dSelectCard"), $("dTop"), $("dMenu"), $("dHandBook"), $("dNewPlant"), $("dProcess"));
	SetNone($("dSurface"), $("iSurfaceBackground"));
	ClearChild($("dFlagMeterTitleB").firstChild);
	EDAll = $("dBody").replaceChild(EDNewAll, EDAll);
	$("dBody").replaceChild(EDNewFlagMeter, $("dFlagMeter"));
	LoadLvl(g)
},
InitGame = function() {
	var 
	//e = NewEle("dServer", "div", "position:absolute;line-height:28px;left:706px;top:245px;width:700px;height:100px;font-size:16px;color:#040;font-family:黑体;font-weight:bold;z-index:2;display:none", 0, $("dAll")),
	c = $User.Server,
	b = c.List,
	a = $("dProcess2"); ! $("dText1") && a.insertBefore(NewEle("dText1", "div", 0, {
		innerHTML: '<span style="line-height:23px;font-size:15px;font-family:&#x9ED1;&#x4F53;;color:#F60;top:32px">欢迎来到<span style="font-family:Verdana;font-weight:700">jspvz-tiiiiiiiii</span>版植物大战僵尸,程序是个人作品,与任何公司无关，本作永久完全免费，素材归POPCAP公司所有</span><br><br><div style="text-align:center"><b><a style="color:#FF0;font-size:15px;text-decoration:none" href="https://space.bilibili.com/3546657895483396" target="_blank">作者主页</a>&nbsp;&nbsp;&nbsp;</b></div>'
	},
	0), a.firstChild);
	LoadLvl()
},
LoadLvl = function(e, c) {
	oSym.Timer && oSym.Stop();
	var b = oSym.Now == c,
	d = $User,
	a = d.Visitor;
	SetBlock($("dLvlLink"));
	e = e || 0;
	//$("dServer") && e != 0 && SetNone($("dServer"));
	oSym.Init(function(g, f) { (f = $("JSPVZ")) && ClearChild(f);
		NewEle("JSPVZ", "script", 0, {
			src: "level/" + (oS.Lvl = g) + ".js",
			type: "text/javascript"
		},
		document.getElementsByTagName("head").item(0))
	},
	[e && b ? 0 : e]);
},
AppearTombstones = function(n, e, m) {
	var r = oGd.$Tombstones,
	k = [],
	h = oS.R + 1,
	b,
	d = 0,
	q,
	a,
	g,
	f,
	s = oGd.$,
	l,
	p;
	while (--h) {
		g = e;
		while (g >= n) { ! r[h + "_" + g] && (k[d++] = [h, g]); --g
		}
	}
	while (m--) {
		q = k[g = Math.floor(Math.random() * k.length)];
		r[p = (h = q[0]) + "_" + (b = q[1])] = 1;
		for (f = 0; f < 4; f++) { (l = s[p + "_" + f]) && l.Die()
		}
		k.splice(g, 1);
		a = NewEle("dTombstones" + h + "_" + b, "div", "position:absolute;width:86px;height:91px;left:" + (GetX(b) - 43) + "px;top:" + (GetY(h) - 91) + "px", 0, EDAll);
		h = Math.floor(Math.random() * 4);
		b = Math.floor(Math.random() * 2);
		var c; (a.appendChild(c = (NewEle("", "div", "background-position:-" + 86 * h + "px -" + 91 * b + "px", {
			className: "Tom1"
		},
		a)).cloneNode(false))).className = "Tom2"
	}
},
ResetGame = function(b) {
	AllAudioPauseCanceled();
	var a = oSym;
	a.Start();
	innerText(b, "暂停游戏");
	$("dMenu1").onclick = ClickMenu;
	SetNone($("dSurface"), $("dPause"));
	$("dPauseAD").innerHTML = ""
},
PauseGame = function(c, a) {
	var b = oSym;
	AllAudioPaused();
	b.Stop();
	innerText(c, "回到游戏");
	$("dMenu1").onclick = null; ! a && SetBlock($("dSurface"), $("dPause"));
	$("dPauseAD").innerHTML = $User.Client.PC && oS.CenterContent ? '<object width="320" height="240" classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=10,0,0,0"><param name="allowScriptAccess" value="always" /><param name="allowFullScreen" value="false" /><param name="movie" value="images/link/flash.swf" /><param name="quality" value="high" /><param name="FlashVars" value="pubid=ca-games-pub-9213474815406375&channels=8885000954&contentid=%e9%9a%8f%e4%be%bf%e5%86%99&adType=graphical_fullscreen&adWidth=320&adHeight=240&descriptionUrl=http%3a%2f%2fwww.4399.com&ad_ul=zh_CN" /><embed width="320" height="240" allowscriptaccess="always" allowfullscreen="false" src="images/link/flash.swf?pubid=ca-games-pub-9213474815406375&channels=8885000954&contentid=%e9%9a%8f%e4%be%bf%e5%86%99&adType=graphical_fullscreen&adWidth=320&adHeight=240&descriptionUrl=http%3a%2f%2fwww.4399.com&ad_ul=zh_CN" quality="high" bgcolor="#ffffff" align="middle" type="application/x-shockwave-flash" pluginspage="http://www.adobe.com/go/getflashplayer_cn" /></object>': '<img src="images/Zombies/NewspaperZombie/1.gif">'
},
ClickMenu = function() {
	oSym.Timer && (AllAudioPaused(), PlayAudio("pause"), oSym.Stop(), SetBlock($("dSurface")), innerText($("dMenu0"), "回到游戏"), ShowOptions())
},
OptionsMenuDown = function(b, a) {
	b.className = "OptionsMenuButtonDown";
	a.style.lineHeight = "102px"
},
OptionsMenuUP = function(b, a) {
	b.className = "OptionsMenuButton";
	a.style.lineHeight = "100px"
},
ShowSpeed = function() {
	PlayAudio("gravebutton");
	SetNone($("dOptionsMenuback"), $("dOptionsMenu"));
	SetBlock($("dSpeedContainer"))
},
HiddenSpeed = function() {
	PlayAudio("tap");
	SetNone($("dSpeedContainer"));
	oS.Lvl && (ResetGame($("dMenu0")))
},
CSpeed = function(a, c, b) {
	$User.Visitor.NowStep = oSym.NowStep = a;
	$User.Visitor.TimeStep = oSym.TimeStep = c;
	$("dDisplaySpeed").innerHTML = b
},
ShowLevel = function() {
	PlayAudio("gravebutton");
	SetNone($("dOptionsMenu"));
	SetBlock($("dAdvSmallContainer"))
},
HiddenLevel = function() {
	PlayAudio("tap");
	SetNone($("dOptionsMenuback"), $("dAdvSmallContainer"));
	oS.Lvl && (SetNone($("dSurface")), ResetGame($("dMenu0")))
},
ShowMiniGame = function() {
	PlayAudio("gravebutton");
	SetBlock($("dMiniSmallContainer"))
},
HiddenMiniGame = function(a) { ! a && PlayAudio("tap");
	SetNone($("dMiniSmallContainer"))
},
ShowRiddleGame = function() {
	PlayAudio("gravebutton");
	SetBlock($("dRiddleSmallContainer"))
},
HiddenRiddleGame = function(a) { ! a && PlayAudio("tap");
	SetNone($("dRiddleSmallContainer"))
},
ShowRiddle0 = function() {
	PlayAudio("gravebutton");
	SetNone($("dRiddleInx"));
	SetBlock($("dRiddle0"));
	$("dRiddleTitle").innerHTML = "益智模式"
},
ShowRiddle1 = function() {
	$User.isAuthorWebsite ? (PlayAudio("gravebutton"), SetNone($("dRiddleInx")), SetBlock($("dRiddle1")), $("dRiddleTitle").innerHTML = "益智模式") : GotoAuthorWebsite("益智模式对战的功能")
},
ReturnRiddleInx = function() {
	PlayAudio("tap");
	SetBlock($("dRiddleInx"));
	SetNone($("dRiddle0"), $("dRiddle1"));
	$("dRiddleSmallContainer").className = "TitleSmallContainer  Almanac_IndexBack";
	$("dRiddleTitle").innerHTML = "益智模式"
},
ShowOptions = function() {
	PlayAudio(oS.Lvl ? "gravebutton": "tap");
	SetBlock($("dOptionsMenuback"), $("dOptionsMenu"))
},
HiddenOptions = function() {
	PlayAudio("gravebutton");
	PlayAudio("buttonclick");
	SetNone($("dOptionsMenuback"), $("dOptionsMenu"));
	oS.Lvl && (SetNone($("dSurface")), ResetGame($("dMenu0")))
},
ViewHandBook = function() {
	SetNone($("dOptionsMenuback"), $("dOptionsMenu"));
	oS.Lvl ? (AllAudioPaused(), PlayAudio("gravebutton"), SetNone($("dSurface")), oSym.Stop(), innerText($("dMenu0"), "回到游戏"), $("dMenu1").onclick = null) : (AllAudioPaused(), PlayAudio("tap"));
	PlayAudio("Look up at the Sky");
	SetVisible($("dHandBook"))
},
ReturnHandBookInx = function() {
	PlayAudio("tap");
	SetNone($("dHandBookP"), $("dHandBookZ"));
	SetHidden($("dHandBookPZ"))
},
CloseHandBook = function() {
	PlayAudio("tap");
	StopAudio("Look up at the Sky");
	oS.Lvl ? ResetGame($("dMenu0")) : oSym.addTask(100, AllAudioPauseCanceled);
	SetNone($("dHandBookP"), $("dHandBookZ"));
	SetHidden($("dHandBookPZ"), $("dHandBook"))
},
ShowHelp = function() {
	AllAudioPaused();
	PlayAudio("tap");
	SetBlock($("dHelp"))
},
HiddenHelp = function() {
	PlayAudio("tap");
	AllAudioPauseCanceled();
	SetNone($("dHelp"))
},
$ = function(a) {
	return document.getElementById(a)
},
$n = function(a) {
	return document.createElement(a)
},
ClearChild = function() {
	var a = arguments.length,
	c;
	while (a--) {
		try {
			c = arguments[a];
			c.parentNode.removeChild(c);
			c = null
		} catch(b) {}
	}
},
SetBlock = function() {
	var a = arguments.length;
	while (a--) {
		try { arguments[a].style.display = "block"; } catch (a) {}
	}
},
SetNone = function() {
	var a = arguments.length;
	while (a--) {
		try { arguments[a].style.display = "none"; } catch (a) {}
	}
},
SetHidden = function() {
	var a = arguments.length;
	while (a--) {
		try { arguments[a].style.visibility = "hidden"; } catch (a) {}
	}
},
SetVisible = function() {
	var a = arguments.length;
	while (a--) {
		try { arguments[a].style.visibility = "visible"; } catch (a) {}
	}
},
SetAlpha = $User.Browser.IE6 ?
function(c, b, a) {
	c.style.filter = "alpha(opacity=" + b + ")"
}: function(c, b, a) {
	c.style.opacity = a
},
SetStyle = function(d, b) {
	var c = d.style, a;
	for (a in b) {
		c[a] = b[a]
	}
	return d
},
NewImg = function(f, e, b, c, d) {
	var a = $n("img");
	a.src = e;
	b && (a.style.cssText = b);
	if (d) {
		for (v in d) {
			a[v] = d[v]
		}
	}
	f && (a.id = f);
	c && c.appendChild(a);
	return a
},
EditImg = function(e, f, c, b, a) {
	f && (e.id = f);
	c && (e.src = c);
	b && SetStyle(e, b);
	a && a.appendChild(e);
	return e
},
NewEle = function(h, b, d, a, e, f, g, c) {
	g = $n(b);
	h && (g.id = h);
	d && (g.style.cssText = d);
	if (a) {
		for (c in a) {
			g[c] = a[c]
		}
	}
	if (f) {
		for (c in f) {
			g.setAttribute(c, f[c])
		}
	}
	e && e.appendChild(g);
	return g
},
EditEle = function(g, f, a, e, b, c) {
	if (f) {
		for (c in f) {
			g.setAttribute(c, f[c])
		}
	}
	a && SetStyle(g, a);
	if (b) {
		for (c in b) {
			g[c] = b[c]
		}
	}
	e && e.appendChild(g);
	return g
},
NewO = function(b, a) {
	return (a = function() {}).prototype = b,
	a
},
SetPrototype = function(d, c, a) {
	a = d.prototype;
	for (var b in c) {
		a[b] = c[b]
	}
},
InheritO = function(d, i, c, g, b, h, f, e, a) {
	var g = function() {};
	g.prototype = new d;
	i && SetPrototype(g, i);
	if (c) {
		a = g.prototype;
		for (f in c) {
			b = a[f].slice(0);
			h = c[f];
			for (e in h) {
				b[e] = h[e]
			}
			g.prototype[f] = b
		}
	}
	return g
},
Compare = function(e, b, a, c, d) {
	return d = e < b ? b: e > a ? a: e,
	c ? [c(d), d] : [d]
},
$Switch = function(h, d, c, a, g, b, e) {
	b = 0;
	g = d.length;
	e = c;
	while (b < g) {
		if (e(h, d[b])) {
			break
		}++b
	}
	return a[b]
},
$SEql = function(c, b, a) {
	return (c in b) ? b[c] : b["default"]
};
$SSml = function(d, c, a) {
	var b = 0;
	LX = c.length;
	while (b < LX) {
		if (d < c[b]) {
			break
		}++b
	}
	return a[b]
},
$SGrt = function(d, c, a) {
	var b = 0;
	LX = c.length;
	while (b < LX) {
		if (d > c[b]) {
			break
		}++b
	}
	return a[b]
},
ImgSpriter = function(h, c, e, f, g) {
	var b = e[f],
	d = b[2],
	a = $(h);
	a && (a.style.backgroundPosition = b[0], oSym.addTask(b[1],
	function(j) {
		j > -1 ? ImgSpriter(h, c, e, j, g) : g(h, c)
	},
	[d]))
},
Ajax = function(a, e, d, c) {
	var b; (b = window.XMLHttpRequest ? (new XMLHttpRequest()) : new window.ActiveXObject("Microsoft.XMLHTTP")) && (c && (b.onreadystatechange = function() {
		b.readyState == 4 && b.status == 200 && c(b.responseText)
	}), b.open(e, a, true), e == "get" ? b.send(null) : (b.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;charset=UTF-8"), b.send(d)))
},
ShowAD = function() {},
ViewChat = function(a) {};
Date.prototype.format = function(b) {
	var c = {
		"M+": this.getMonth() + 1,
		"d+": this.getDate(),
		"h+": this.getHours(),
		"m+": this.getMinutes(),
		"s+": this.getSeconds(),
		"q+": Math.floor((this.getMonth() + 3) / 3),
		S: this.getMilliseconds()
	};
	if (/(y+)/.test(b)) {
		b = b.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length))
	}
	for (var a in c) {
		if (new RegExp("(" + a + ")").test(b)) {
			b = b.replace(RegExp.$1, RegExp.$1.length == 1 ? c[a] : ("00" + c[a]).substr(("" + c[a]).length))
		}
	}
	return b
},
NewMusic = $User.HTML5 ?
function(a) {
	NewAudio({
		autoplay: true,
		loop: true,
		source: a
	})
}: function(a) { ! oS.Silence && ($("oEmbed").innerHTML = '<object classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=10,0,0,0" width="0" height="0" align="middle"><param name="allowScriptAccess" value="always"><param name="allowFullScreen" value="false" /><param name="movie" value="music/' + a + '.swf"><param name="quality" value="high" /><param name="bgcolor" value="#ffffff" /><embed width="0" height="0" src="music/' + a + '" quality="high" pluginspage="http://www.adobe.com/go/getflashplayer_cn" align="middle" play="true" loop="true" scale="showall" wmode="window" devicefont="false" bgcolor="#ffffff" name="ad" menu="true" allowfullscreen="false" allowscriptaccess="always" salign="" type="application/x-shockwave-flash"></object>')
},
PauseMusic = $User.HTML5 ?
function() {
	var a = oAudio[oS.LoadMusic];
	a.currentTime = 0;
	a.pause()
}: function() {
	$("oEmbed").innerHTML = ""
},
StartAdventure = function(d) {
	if (d != undefined && d != 0) {
		SelectModal(d);
		return
	}
	var c = $("ZombieHand"),
	b = $("dAdventure"),
	a = NewImg("", "images/interface/ZombieHand.png", "position:absolute;left:0", c);
	b.onclick = b.onmouseover = b.onmouseout = null;
	SetBlock(c);
	StopMusic();
	PlayAudio("losemusic");
	oSym.addTask(120,
	function() {
		PlayAudio("evillaugh")
	},
	[]);
	oSym.addTask(7,
	function(f, e, g) {
		e.style.left = (g -= 330) + "px"; --f && oSym.addTask(7, arguments.callee, [f, e, g])
	},
	[6, a, 0]);
	$User.HTML5 ? (function(f, g, e) {
		if (--e) {
			f.style.backgroundPosition = ["top", "bottom"][g];
			oSym.addTask(10, arguments.callee, [f, g ? 0 : 1, e])
		} else {
			f.style.backgroundPosition = "top",
			f.onclick = function () { StartAdventure(); };
			f.onmouseover = function() {
				this.style.backgroundPosition = "bottom"
			};
			f.onmouseout = function() {
				this.style.backgroundPosition = "top"
			};
			StopAudio("evillaugh");
			SelectModal(d);
			c.innerHTML = ""
		}
	})(b, 1, 50) : (NewMusic("evillaugh"), (function(f, g, e) {
		if (--e) {
			f.style.backgroundPosition = ["top", "bottom"][g];
			oSym.addTask(10, arguments.callee, [f, g ? 0 : 1, e])
		} else {
			f.style.backgroundPosition = "top",
			f.onclick = function () { StartAdventure(); };
			f.onmouseover = function() {
				this.style.backgroundPosition = "bottom"
			};
			f.onmouseout = function() {
				this.style.backgroundPosition = "top"
			};
			SelectModal(d);
			c.innerHTML = ""
		}
	})(b, 1, 50))
},
oAudio = {},
PausedAudioArr = [],
NewAudio = $User.HTML5 ?
function(b) {
	var a = b.source;
	if (oAudio[a]) {
		return
	}
	var f = document.createElement("audio"),
	c = b.autoplay,
	g = b.loop,
	m,
	h = {
		mp3: "audio/mpeg",
		ogg: "audio/ogg",
		aac: "audio/mp4"
	},
	k = b.preload,
	l = b.callback,
	j = ["mp3", "ogg"],
	e = j.length,
	d;
	f.autoplay = c ? true: false;
	g && f.addEventListener("ended",
	function() {
		f.play()
	},
	false);
	while (e--) { (m = document.createElement("source")).type = h[d = j[e]];
		m.src = "audio/" + a + "." + d;
		f.appendChild(m)
	}
	f.preload = k == undefined ? "auto": ["auto", "meta", "none"][k];
	f.muted = oS.Silence;
	l && f.addEventListener("canplaythrough", l, false);
	return (oAudio[a] = f)
}: function() {},
PlayMusic = $User.HTML5 ?
function(b) {
	var a = oAudio[b];
	if (a) {
		try {
			a.currentTime = 0
		} catch(c) {}
		a.play()
	} else {
		NewMusic(b);
		oAudio[b].play()
	}
}: function(a) {
	NewMusic(a)
},
PlayAudio = $User.HTML5 ?
function(c, a) {
	var b = oAudio[c];
      var id;
	b ? (id=b,b.loop = !!a, b.play()) : id=(NewAudio({
		source: c,
		loop: !!a
	})).play();
return id
}: function() {},
PauseAudio = $User.HTML5 ?
function(a) {
	oAudio[a].pause()
}: function() {},
StopMusic = $User.HTML5 ?
function() {
	var a = oAudio[oS.LoadMusic];
	try {
		a.currentTime = 0
	} catch(b) {}
	a.pause()
}: function() {},
StopAudio = $User.HTML5 ?
function(b) {
	var a = oAudio[b];
	try {
		a.currentTime = 0
	} catch(c) {}
	a.pause()
}: function() {},
AllAudioStop = $User.HTML5 ?
function(c) {
	var a, b;
	for (a in oAudio) {
		b = oAudio[a];
		try {
			b.currentTime = 0
		} catch(d) {}
		b.pause()
	}
}: function() {},
AllAudioPaused = $User.HTML5 ?
function() {
	var a, b;
	for (a in oAudio) {
		b = oAudio[a]; ! (b.paused || b.ended) && (PausedAudioArr.push(a), b.pause())
	}
}: function() {},
AllAudioPauseCanceled = $User.HTML5 ?
function() {
	var a = PausedAudioArr.length;
	while (a--) {
		oAudio[PausedAudioArr[a]].play()
	}
	PausedAudioArr.length = 0
}: function() {},
AllAudioMuted = function() {
	var a;
	for (a in oAudio) {
		oAudio[a].muted = true
	}
},
AllAudioMuteCanceled = function() {
	var a;
	for (a in oAudio) {
		oAudio[a].muted = false
	}
},
CheckSilence = $User.HTML5 ?
function(a) {
	var b = a.checked ? 1 : 0;
	b != oS.Silence && (addCookie("JSPVZSilence", oS.Silence = b), b ? AllAudioMuted() : AllAudioMuteCanceled())
}: function(a) {
	var b = a.checked ? 1 : 0;
	b != oS.Silence && (addCookie("JSPVZSilence", oS.Silence = b), b ? PauseMusic() : NewMusic(oS.StartGameMusic))
};
