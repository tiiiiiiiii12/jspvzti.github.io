oS.Init({
	PName: [oPeashooter, oSunFlower, oCherryBomb, oWallNut, oPotatoMine, oSnowPea, oChomper, oRepeater, oPuffShroom, oSunShroom, oFumeShroom, oGraveBuster, oScaredyShroom, oIceShroom, oDoomShroom, oLilyPad, oSquash, oThreepeater, oTangleKelp, oJalapeno, oSpikeweed, oTorchwood, oTallNut, oSeaShroom, oPlantern, oCactus, oBlover, oSplitPea, oStarfruit,oPumpkinHead,oGarlic,oUmbrellaLeaf,oCoffeeBean,oCabbage],
	ZName: [oZombie, oZombie2, oZombie3, oImp,oJackinTheBoxZombie,oConeheadZombie,oFootballZombie,oPoleVaultingZombie,oPeaZombie,oCatapultZombie],
	PicArr: function() {
		var a = oMelonPult.prototype,
			b = a.PicArr;
		return ["images/interface/background_Dark.jpg","images/interface/Tombstones.png", "images/interface/Tombstone_mounds.png", b[a.CardGif], b[a.NormalGif]]
	}(),
	backgroundImage: "images/interface/background_Dark.jpg",
	CanSelectCard: 1,
	DKind: 0,
	SunNum: Math.round(Math.random()*100+50),
	LevelName: "5-3",
	LvlEName: 43,
	AudioArr: ["puff"],
	LargeWaveFlag: {
  10: $("imgFlag3"),
  20: $("imgFlag2"),
	30: $("imgFlag1")
	},
	Monitor: {
		f: AppearTombstones,
		ar: [7, 9, 15]
	},
	UserDefinedFlagFunc: function(a) {
		if(oP.FlagZombies>24){
      AppearTombstones(8,9,2),oP.SetTimeoutTomZombie([oZombie,oConeheadZombie,oPeaZombie,oImp,oFootballZombie])
    }
	if(oP.FlagZombies>24){
        for (i in $Z) $Z[i]&&$Z[i].PZ&&Math.random()*100>oP.FlagZombies&&($Z[i].oPrivateAct=$Z[i].PrivateAct,$Z[i].PrivateAct=function(a){
          a.oPrivateAct(a);
          oNewspaperZombie.prototype.JudgeHidden(a)
        });
	}
	if(oP.FlagZombies>17){
        for (i in $Z) $Z[i]&&$Z[i].PZ&&Math.random()*100>Math.ceil(oP.FlagZombies*1.5)&&oLadderZombie.prototype.getAid($Z[i],0,oP.FlagZombies*100);
	}
	},
	StartGameMusic: "rebeatedupnight",
	LoadAccess: function(a) {
if($User.Visitor.Progress<43)return document.write("跳关好玩吗？");
  CheckEditZombie(oS.LevelEName);
  oHypnoShroom.prototype.Tooltip="";
  oHypnoShroom.prototype.Produce="你好，房主";
	SetHidden($("dChapter1"),$("dChapter2"),$("dChapter3"),$("dChapter4"));
	oAudio["Look up at the Sky"].playbackRate=Math.random()*0.7+0.7;//音乐变速
  NewImg("dDave", "images/Plants/FumeShroom/FumeShroom.gif", "left:-30px;width:400px;height:352px;top:200px", EDAll);
	NewEle("DivTeach", "div", 0, 0, EDAll);
		(function(d) {
			var b = arguments.callee,
				c = $("DivTeach");
			switch (d) {
				case 0:
            innerText(c, "房主在吗？",1);
					  PlayAudio("fume");
						c.onclick = function() {
							c.onclick=null;
							oSym.addTask(50, b, [1])
						};
					break;
				case 1:
					PlayAudio("fume");
					c.onclick = function() {
						c.onclick=null;
						oSym.addTask(80, b, [2])
					};
					innerText(c, "你应该知道戴夫失踪了吧？",1);
					break;
				case 2:
					PlayAudio("fume");
						c.onclick = function() {
							c.onclick=null;
							oSym.addTask(80, b, [3])
						};
					innerText(c, "他好像被抓走…或者被控制了。",1);
					break;
				case 3:
					PlayAudio("fume");
						c.onclick = function() {
							c.onclick=null;
							oSym.addTask(80, b, [4])
					};
					innerText(c, "我已经感觉到，",1);
					break;
				case 4:
					PlayAudio("fume");
						c.onclick = function() {
							c.onclick=null;
							oSym.addTask(80, b, [5])
						};
					innerText(c, "有一股神秘的力量已经介入。",1);
					break;
				case 5:
          PlayAudio("fume");
						c.onclick = function() {
							c.onclick=null;
							oSym.addTask(80, b, [6])
						};
					innerText(c, "那股力量很强大，祝你好运吧！",1);
					break;
			case 6:
          PlayAudio("fume");
						c.onclick = function() {
							c.onclick=null;
							oSym.addTask(80, b, [7])
						};
					innerText(c, "记得带上路灯花照明！",1);
					break;
				case 7:
			c.onclick = null;
          oSym.addTask(1,function(Left){
            $("dDave").style.left=Left+"px";
            (Left-=5)>-430?oSym.addTask(1,arguments.callee,[Left]):(ClearChild($("dDave")),a(0),ClearChild($("DivTeach")));
          },[0]);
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
    [oJackinTheBoxZombie, 1, 1],
    [oFootballZombie, 1, 5,[10,20,30]],
    [oPoleVaultingZombie, 1, 1],
    [oPeaZombie, 1, 1],
	  [oCatapultZombie, 1, 1]
	],
	FlagNum: 33,
  FlagToSumNum: {
		a1: [3, 5, 9,13,15,19,23,25,29],
		a2: [2, 3, 10,18,6,12,25,10,20,35]
	},
	FlagToMonitor: {
		9: [ShowLargeWave, 0],
    19: [ShowLargeWave, 0],
    29: [ShowFinalWave, 0] 
	},
	FlagToEnd: function() {
		NewImg("imgSF", "images/Card/Plants/MelonPult.png", "left:667px;top:220px;clip:rect(auto,auto,60px,auto)", EDAll, {
			onclick: function() {
        ClearChild($("PointerUD"));
				GetNewCard(this,oMelonPult, 44);
				alert("下次打开游戏时，您可以在指令行输入“WomtXsHevoJsyv”以证明你通过此关（建议自行保存）");
			}
		});
		NewImg("PointerUD", "images/interface/PointerDown.gif", "top:185px;left:676px", EDAll)
	}
});
