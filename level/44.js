oGargantuar.prototype.throwImpnum=3;
oPogoZombie.prototype.Lvl=5;
oPogoZombie.prototype.JumpRange=180;
oNewspaperZombie.prototype.tasktime=40;
oNewspaperZombie.prototype.Lvl=5;
oNewspaperZombie.prototype.HP=700;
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
        for (i in $Z) $Z[i]&&$Z[i].PZ&&Math.random()*100>oP.FlagZombies&&($Z[i].oPrivateAct=$Z[i].PrivateAct,$Z[i].PrivateAct=function(a){
          a.oPrivateAct(a);
          oNewspaperZombie.prototype.JudgeHidden(a)
        });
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
    [oGargantuar, 1, 5,[10,20,30]],
    [oPoleVaultingZombie, 1, 4],
    [oPeaZombie, 1, 1],
	  [oPogoZombie, 1, 4]
	],
	FlagNum: 36,
  FlagToSumNum: {
		a1: [3, 5, 9,13,15,19,23,25,29],
		a2: [3, 4, 12,20,8,15,23,13,24,50]
	},
	FlagToMonitor: {
		9: [ShowLargeWave, 0],
    19: [ShowLargeWave, 0],
    29: [ShowFinalWave, 0] 
	},
	FlagToEnd: function() {
		NewImg("imgSF", "images/Card/interface/thophy.png", "left:667px;top:220px;", EDAll, {
			onclick: function() {
        ClearChild($("PointerUD"));
				SelectModal(45);
				alert("下次打开游戏时，您可以在指令行输入“WomtXsHevoJsyv”以证明你通过此关（建议自行保存）");
			}
		});
		NewImg("PointerUD", "images/interface/PointerDown.gif", "top:185px;left:676px", EDAll)
	}
});
