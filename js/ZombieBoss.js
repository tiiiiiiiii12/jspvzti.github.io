var oGargantuarBoss = InheritO(oGargantuar, {
  throwImpnum: 1,
  Lvl: 200,
  hasthrew: 0,
  width: 350,
  CanPass: function(d, c) {
    return c
  },
PicArr: (function() {
    var a = "images/Zombies/GigaGargantuar/";
    return ["images/Card/Zombies/dr.png", a + "0.gif", a + "Walk.gif", a + "Attack.gif" + $Random + Math.random(), "images/Zombies/Gargantuar/ImpToLand.gif", a + "throwImp.gif", a + "ImplessDie.gif", a + "Die.gif", a + "ImplessWalk.gif", a + "0.gif", a + "ImplessAttack.gif" + $Random + Math.random()]
  })(),
  flatTire:function(){},
  beAttackedPointL: 154,
  beAttackedPointR: 285,
  HP:80000,
  lastHP2:40000,
  lastHP3:65000,
  level:1,
  WalkToLadder:function(){},//不走梯子
  height: 300,
  lastHP:15000,
  bedevil:function(a,b){
    if(b==2){
      CZombies.prototype.bedevil(a,0)
    }
  },
  NormalAttack: function(d, c) {
    PlayAudio("zaji");
    oSym.addTask(125, function(f, e) {
      var h = $Z[f];
      var tp;
      $P[e]&&PrivateTombstones($P[e].R,$P[e].C);
	  h.PrivateAttack&&h.PrivateAttack(h);
      for (i = -1; i <= 3; i++) {
        h && h.beAttacked && !h.FreeFreezeTime && !h.FreeSetbodyTime && ((d = $P[e]) && (tp = oGd.$[d.R + "_" + d.C + "_" + i]) && tp.getHurt(h, 1, 50),
          oSym.addTask(40, function(h) {
            $Z[f] && h.JudgeAttack()
          }, [h]))
      }
    }, [d, c]);
  },
getFreeze:function(){},
  CheckSkill:function(a){
	for(i=1;i<=oS.R;i++){
		if(a.PZ){
		PrivateTombstones(i,9);
		PrivateTombstones(i,8)
		}else{
		PrivateTombstones(i,9);
		PrivateTombstones(i,8)
			 }
	}
	PlayAudio("explosion");
    oSym.addTask(1000, function(a) {
		if($Z[a.id]){
	var Num=Math.floor(Math.random() * a.Skill.length);
      a.Skill[Num].func(a);
      a.HP<a.lastHP&&(a.PrivateAttack=function(a){
CustomZombie(oWallNutZombie,a.R,GetC(a.ZX)-(a.WalkDirection?-1:1),!a.PZ).PrivateBirth=function(a){
SetHidden(a.Ele);
oSym.addTask(0,function(a){
a.Boom(a);
},[a])
}},a.Speed=a.OSpeed=1.6,a.jianshang*=0.5);
	NewEle("DivTeach", "div", 0, 0, EDAll);
	innerText($("DivTeach"),a.Skill[Num].name);
	oSym.addTask(500, ClearChild,[$("DivTeach")]);
	oSym.addTask(1200 + (a.HP * 0.01),arguments.callee,[a])
	}
    }, [a])
  },
  SetZombie: function(a) {
      oSym.addTask(500, function(a) {
		if(!$Z[a.id])return;
		a.getr(a,5,1);
        a.ChangeR(a);
        if (a.HP >= a.lastHP3) {
		try{
          oP.SetTimeoutAirdropZombie(GetC(a.ZX),GetC(a.ZX),3,[oZombie, oPeaZombie, oConeheadZombie,oPoleVaultingZombie,oBucketheadZombie],!a.PZ);
		  oP.SetTimeoutTomZombie([oZombie,oPeaZombie]);
		}catch{};
        } else if (a.HP >= a.lastHP2) {
          try{
          oP.SetTimeoutAirdropZombie(GetC(a.ZX),GetC(a.ZX),5,[oZombie, oPeaZombie,oFootballZombie,oScreenDoorZombie,oConeheadZombie,oDancingZombie,oPoleVaultingZombie,oNewspaperZombie], !a.PZ);
          oP.SetTimeoutTomZombie([oZombie, oPeaZombie, oConeheadZombie]);
		  a.PZ?AppearTombstones(8, 9, 1):PrivateTombstones1(Math.floor(Math.random()*oS.R+1),Math.floor(Math.random()*3+1));
			}catch{};
} else if (a.HP >= a.lastHP) {
          try{
          oP.SetTimeoutAirdropZombie(GetC(a.ZX)-1,GetC(a.ZX)+1,7,[oGatlingPeaZombie,oCatapultZombie,oJackinTheBoxZombie,oBucketheadZombie,oLadderZombie,oDancingZombie,oPoleVaultingZombie,oFootballZombie,oNewspaperZombie,oSquashZombie],!a.PZ);
          oP.SetTimeoutTomZombie([oZombie, oBucketheadZombie, oConeheadZombie,oScreenDoorZombie]);
		  a.PZ?AppearTombstones(7, 9, 1):PrivateTombstones1(Math.floor(Math.random()*oS.R+1),Math.floor(Math.random()*3+1));
			}catch{};
}else {
          try{
          oP.SetTimeoutAirdropZombie(GetC(a.ZX)-2,GetC(a.ZX)+2,10,[oCatapultZombie,oLadderZombie,oFootballZombie, oGargantuar, oTallNutZombie,oGatlingPeaZombie,oJalapenoZombie,oSquashZombie],!a.PZ);
          oP.SetTimeoutTomZombie([oZombie,oFootballZombie,oScreenDoorZombie,oBucketheadZombie]);
		  a.PZ?AppearTombstones(6, 9, 2):PrivateTombstones1(Math.floor(Math.random()*oS.R+1),Math.floor(Math.random()*3+1));
			}catch{};
        }
		$Z[a.id]&&oSym.addTask(1500 + (a.HP * 0.01),arguments.callee,[a])
      }, [a])
  },
  Skill: [
{
name:"The world",
tip:"使场上植物被冻结,持续5秒",
func:function(a){
for (u in $P) e = $P[u], e&&a.PZ&& e.getFreeze(e,u,500);
for (i in $Z) Z = $Z[i], Z&&(Z.PZ!=a.PZ)&&Z.ZX<oS.W&&Z.ZX>100&&Z.getFreeze(Z,i,500)
}
},
{
name:"坚果屏障",
tip:"召唤坚果障碍",
func:function(a){
for (i=1;i<=oS.R;i++){
	CustomZombie(oNutZombie,i,Math.floor(Math.random()*5+3),!a.PZ);
	CustomZombie(oNutZombie,i,Math.floor(Math.random()*5+3),!a.PZ);
	a.HP<=a.lastHP&&CustomZombie(oNutZombie,i,Math.floor(Math.random()*5+3),!a.PZ);
}
}
},
	{
name:"脑旗号角",
tip:"在本行最后一列召唤旗帜僵尸",
func:function(a){
	var b=CustomZombie(oFlagZombie,a.R,!a.PZ?1:9,!a.PZ);
	b.HP=Math.max(500,Math.max(5/Math.max(Math.round(a.HP/6000),1),1));
	b.jinyinnum=(a.HP>=a.lastHP?25:100)
}
},
{
name:"小鬼狂潮",
tip:"用更大的力气丢出小鬼并换行，持续三次，若血量小于20000则持续五次",
func:function(a){
	a.hasthrew=0;
	a.throwImpnum=a.HP<a.lastHP?5:3;
	a.throwImp(a);
	a.PrivateAct=function(a){
		a.throwImpnum>a.hasthrew&&a.canWalk(a,a.id)&&a.throwImp(a)
	}
}
},
	{
name:"穿刺重弹",
tip:"砸地产生能造成穿透伤害的子弹",
func:function(a) {
    var b = "PB" + Math.random();
	a.BulletEle = NewImg(0, "images/Plants/Cactus/Projectile" + ($User.Browser.IE6 ? 8 : 32) + ".png", "left:" + (a.AttackedLX) + "px;top:" + (a.pixelTop + 240) + "px;width:60px;height:32px;transform:rotateY(180deg);visibility:hidden;z-index:" + (a.zIndex + 2));
    EditEle(a.BulletEle.cloneNode(false), {
        id: b
      },
      0, EDPZ);
	PlayAudio("zaji");
	a.EleBody.src=a.PicArr[3];
	a.isAttacking=1;
	oSym.addTask(125,function(a,b){
	if(!$Z[a.id])return;
	oSym.addTask(40,function(a){
		$Z[a.id]&&(a.EleBody.src=a.PicArr[2],a.isAttacking=0)
	},[a]);
    oSym.addTask(1,
      function(d) {
        var c = $(d);
        c && SetVisible(c)
      },
      [b]);
    oSym.addTask(1,
      function(f, j, n, i, o) {
        var l, e = GetC(n);
        var Kind = 3,
			Z = oZ[a.PZ?"getHZ1":"getZ0"](n,i),
          d;
		Z && Z.Altitude == 1 && (Z.getHit0(Z,100,0));
        while (Kind--) {
          (d = oGd.$[i + "_" + e + "_" + Kind]) && a.PZ&&(d.canEat) && (d.Stature >= 0) && (d.EName != "oBrains") && (d.AttackedLX < n) && (d.AttackedRX > n) && (d.getHurt(a, 3, 100))
        }
(n += (l = !a.PZ?5:-5)) < oS.W && n > 100 ? (j.style.left = (o += l) + "px", oSym.addTask(1, arguments.callee, [f, j, n, i, o])) : (ClearChild(j),a.BulletEle=null)
      },
      [b, $(b), a.ZX, a.R, a.ZX - 20])
	},[a,b])
  }
}
  ],
  getr: function(e, l, c) {
    if (c) {
      CZombies.prototype.getr(e, l)
    }
  },
  Boss:1,
  hasthrew: 0,
  PrivateAct: function(h){
      !h.Walkin&&(h.PZ?h.ZX<=700:h.ZX>=150)&&(h.OSpeed=h.Speed=0,h.Walkin=1,h.CheckSkill(h),h.SetZombie(h))
    },
  jinyinnum:100,
  jinyinAct: function(a) {},
  PrivateDie: function(){},
  throwImp: function(g) {
    g.ChkActs = function() {
        return 1
      },
      g.ChkActs1 = function() {
        return 1
      },
	g.hasthrew+=1,
      g.EleBody.src = g.PicArr[g.throwImpGif], oSym.addTask(100,
        function(m, l) {
          var k = $Z[m];
          if (!k) {
            return
          }
          PlayAudio("ImpToLand");
          var AC = Math.max(GetC(k.ZX) - 6 * k.PZ, 2);
          oSym.addTask(100, ClearChild, [NewImg(0, k.PicArr[k.ImpToLandGif], "left:" + (GetX(AC) - 30) + "px;top:" + (k.pixelTop + 150) + "px;transform:" + (k.PZ ? "rotateY(0px)" : "rotateY(180px)") + ";z-index:" + k.zIndex, EDPZ)]);
          oSym.addTask(100, function(k) {
            CustomZombie(oImp, k.R, AC, k.PZ ? 0 : 1);
          }, [k]);
          var j = CZombies.prototype;
          k.ChkActs = !k.WalkDirection ? j.ChkActs : j.ChkActs1;
          k.ChkActs1 = j.ChkActs1;
          k.EleBody.src=l;
        },
        [g.id, g.PicArr[g.NormalGif]])
  },
  SunNum: 1000,
  coolTime:Infinity,
  EName: "oGargantuarBoss",
  CName: "首领巨人",
  Produce: 'boss类僵尸，有不同的阶段，每失去25000血进入下一阶段，且每隔一段时间发动特殊技能<br>韧性：<font color="#FF0000">极高(80000)</font><br>应该就是最终boss了……吗？'
})
