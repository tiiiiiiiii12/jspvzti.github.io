oPoleVaultingZombie=oPoleVaultingZombie_5;
oNewspaperZombie=oNewspaperZombie_5;
oPogoZombie=oPogoZombie_5;
oGargantuar=oGargantuar_5;
oS.Init({
	PName: [oPeashooter, oSunFlower, oCherryBomb, oWallNut, oPotatoMine, oSnowPea, oChomper, oRepeater, oPuffShroom, oSunShroom, oFumeShroom, oGraveBuster, oScaredyShroom, oIceShroom, oDoomShroom, oLilyPad, oSquash, oThreepeater, oTangleKelp, oJalapeno, oSpikeweed, oTorchwood, oTallNut, oSeaShroom, oPlantern, oCactus, oBlover, oSplitPea, oStarfruit,oPumpkinHead,oGarlic,oUmbrellaLeaf,oCoffeeBean,oCabbage,oMelonPult],
	ZName: [oZombie, oZombie2, oZombie3, oImp,oGargantuar,oConeheadZombie,oNewspaperZombie,oPoleVaultingZombie,oPeaZombie,oPogoZombie],
	PicArr: function() {
		var a = oMelonPult.prototype,
			b = a.PicArr;
		return ["images/interface/background_Dark.jpg","images/interface/Tombstones.png", "images/interface/Tombstone_mounds.png", b[a.CardGif], b[a.NormalGif]]
	}(),
	backgroundImage: "images/interface/background_Dark.jpg",
	CanSelectCard: 1,
	DKind: 0,
	SunNum: Math.round(Math.random()*200+100),
	LevelName: "5-4",
	LvlEName: 44,
	AudioArr: ["puff"],
	LargeWaveFlag: {
  10: $("imgFlag3"),
  20: $("imgFlag2"),
	30: $("imgFlag1")
	},
	Monitor: {
		f: AppearTombstones,
		ar: [6, 9, 12]
	},
	UserDefinedFlagFunc: function(a) {
		if(oP.FlagZombies>21){
      try{
      AppearTombstones(8,9,1);
      oP.SetTimeoutTomZombie([oZombie,oConeheadZombie,oPeaZombie,oImp,oNewspaperZombie])
      }catch{}
    }
	if(oP.FlagZombies>24){
        for (i in $Z) {
		if($Z[i]&&$Z[i].PZ&&Math.random()*100>oP.FlagZombies/Math.max($Z[i].BodyType,1)){
		$Z[i].oPrivateAct=$Z[i].PrivateAct;
		$Z[i].PrivateAct=function(a){
		try{
          a.oPrivateAct(a);
          oNewspaperZombie.prototype.JudgeHidden(a)
		}catch{}
        }
		}
		}
	}
	if(oP.FlagZombies>12){
        for (i in $Z) $Z[i]&&$Z[i].PZ&&Math.random()*100>Math.ceil(oP.FlagZombies*1.5)&&oLadderZombie.prototype.getAid($Z[i],0,oP.FlagZombies*100);
	}
	},
	StartGameMusic: "rebeatedupnight",
	LoadAccess: function(a) {
if($User.Visitor.Progress<44)return document.write("跳关好玩吗？");
	oAudio["Look up at the Sky"].playbackRate=Math.random()*0.7+0.7;//音乐变速
	NewEle("DivTeach", "div", 0, 0, EDAll);
		(function(d) {
			var b = arguments.callee,
				c = $("DivTeach");
			switch (d) {
				case 0:
            innerText(c, "……",1);
						c.onclick = function() {
							c.onclick=null;
							oSym.addTask(50, b, [1])
						};
					break;
				case 1:
					c.onclick = function() {
						c.onclick=null;
						oSym.addTask(50, b, [2])
					};
					innerText(c, "看来戴夫是凶多吉少了。",1);
					break;
				case 2:
						c.onclick = function() {
							c.onclick=null;
							oSym.addTask(50, b, [3])
						};
					innerText(c, "姑且缅怀一下他吧。",1);
					break;
				case 3:
						c.onclick = function() {
							c.onclick=null;
							oSym.addTask(50, b, [4])
					};
					innerText(c, "看来剩下的尸潮，只能靠自己了。",1);
					break;
				case 4:
			c.onclick = null;
      ClearChild($("DivTeach"));
      a(0);
			}
		})(0)
	}
}, {
	AZ: [
		[oZombie, 3, 1],
		[oZombie2, 2, 1],
		[oZombie3, 2, 1],
		[oImp, 2, 1],
    [oConeheadZombie, 1, 1],
    [oNewspaperZombie, 1, 5],
    [oGargantuar, 1, 30,[10,20,30]],
    [oPoleVaultingZombie, 1, 4],
    [oPeaZombie, 1, 1],
	  [oPogoZombie, 1, 4]
	],
	FlagNum: 35,
  FlagToSumNum: {
		a1: [3, 5, 9,13,15,19,23,25,33],
		a2: [3, 4, 12,20,8,15,23,13,24,50]
	},
	FlagToMonitor: {
		9: [ShowLargeWave, 0],
    19: [ShowLargeWave, 0],
    35: [ShowFinalWave, 0] 
	},
		FlagToEnd: function() {
		NewImg("imgSF", "images/interface/ZombieNoteSmall.png", "left:667px;top:220px;z-index:600", EDAll, {
			onclick: function() {
				PlayAudio("winmusic");
				StopMusic();
				SetHidden(EDPZ);
				SetHidden($("PointerUD"),$("dFlagMeter"),$("dCardList"),$("dMenu"),$("dFlagMeterContent"));
				NewEle("Dev_Canvas", "div", "left:0px; top:0px; pointer-events:none; position:absolute;width:1500px;height:600px;z-index:500", 0, EDAll);
NewEle("Canvas", "canvas", "pointer-events:none; border:0px solid red;top:0px;left:0px;z-index:200;", {height:600,width:1500}, $("Dev_Canvas"));
Show_canvas = $('Canvas'), Show_ctx = Show_canvas.getContext('2d');
oSym.addTask(1, function(canvas, ctx, alpha, kind){
	canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
	ctx.fillStyle = 'rgba(0,0,0,' + alpha +')', ctx.fillRect(0, 0, canvas.width, canvas.height);
			if(kind == 0 && alpha <= 1){
				oSym.addTask(1, arguments.callee, [canvas, ctx, alpha + 0.05, kind]);
			}
		}, [Show_canvas, Show_ctx, 0, 0]);
		NewEle("NextLevel", "input", "position:absolute;left:350px;top:550px;width:225px;height:35px;border-radius:12.5px;white-space:pre;background:rgba(0,0,0,0.733);color:rgb(255,255,255);font-family:楷体;font-size:22px;font-weight:bold;cursor:pointer;z-index:700;visibility:visible;", {
                onclick: function() {
                SelectModal(45);
				alert("下次打开游戏时，您可以在指令行输入“OjAdqzAdqzHdidBvhz”以证明你通过此关（建议自行保存）");
                }
            }, EDAll, {
                "type": "button",
                "value": "下一关"
            });
				(SetStyle(this, {
					width: "613px",
					height: "399px",
					left: "193px",
					top: "100px"
				})).src = "images/interface/HypNote1.png";
			}
		});
		NewImg("PointerUD", "images/interface/PointerDown.gif", "top:185px;left:676px", EDAll)
	}
});
