var CPlants = NewO({
        name: "Plants",
        HP: 300,
        PKind: 1,
        beAttackedPointL: 20,
        CardGif: 0,
        StaticGif: 1,
        NormalGif: 2,
        BookHandBack: 0,
        canEat: 1,
        jinyinnum:25,
        zIndex: 0,
        AudioArr: [],
        coolTime: 7.5,
        CanSelect: 1,
        canTrigger: 1,
        Stature: 0,
        Sleep: 0,
        AttTime:0,
        CanGrow: function(c, b, e) {
            var a = b + "_" + e,
                d = oS.ArP;
            return d ? oGd.$LF[b] == 1 ? (e > 0 && e < d.ArC[1] && !(oGd.$Crater[a] || oGd.$Tombstones[a]==1|| c[1]&&(c[1].EName!=this.EName||c[1].jinyin))) : c[0]&&(!c[1]||(c[1].EName!=this.EName||c[1].jinyin)) : oGd.$LF[b] == 1 ? !(e < 1 || e > 9 || oGd.$Crater[a] || oGd.$Tombstones[a]==1|| c[1]&&(c[1].EName!=this.EName||c[1].jinyin)) : c[0]&&(!c[1]||(c[1].EName==this.EName&&!c.jinyin))
        },
	getPea:function(c,b,a){
		var d=this;
		d.getHurt(c,b,a)
	},
        getHurt: function(e, c, b) {
            var d = this,
                a = d.id;
            !(c % 3) ? (d.HP -= b) < 1 && d.Die(): d.Die()
        },
        GetDY: function(b, c, a) {
            return a[0] ? -21 : -15
        },
        GetDX: function() {
            return -Math.floor(this.width * 0.5)
        },
        GetDBottom: function() {
            return this.height
        },
	EditCanEat:function(a,e){
for (i = 0; i <= 3; i++) {
	var b=oGd.$[a.R + "_" + a.C + "_" + i];
   b && (b.canEat = e?(b.canEat||b.OcanEat):0)
  }
	},
	LadderDie:function(a,b){
		a.EditCanEat(a,1);
		ClearChild($("ladder_" + a.R + "_" + a.C));
		if(oGd.$Ladder[a.R + "_" + a.C]){
		delete oGd.$Ladder[a.R + "_" + a.C]
		}
	},
getLadder:function() {
  var a = this;
  for (i = 0; i <= 3; i++) {
    oGd.$[a.R + "_" + a.C + "_" + i] && (oGd.$[a.R + "_" + a.C + "_" + i].OcanEat=oGd.$[a.R + "_" + a.C + "_" + i].canEat,oGd.$[a.R + "_" + a.C + "_" + i].canEat=0)//先将原有的canEat备份，以备消梯
  }
  oGd.$Ladder[a.R+"_"+a.C]=true;
  NewImg("ladder_" + a.R + "_" + a.C, "images/Zombies/LadderZombie/Zombie_ladder_5.png", "left:" + (GetX(a.C) - 20) + "px;top:" + (GetY(a.R) - 120) + "px;z-index:" + a.zIndex, EDPZ);
  oSym.addTask(0, function(a, d) {
	a.EditCanEat(a);
    var c = oZ.getArZ(a.pixelRight, a.pixelRight + 5, a.R);
    b = c.length;
    while (b--) {
      !c[b].WalkDirection&&c[b].Altitude==1&&!c[b].FreeSetbodyTime && (c[b].WalkToLadder(c[b]));
    }
    oGd.$Ladder[a.R + "_" + a.C]&&$P[d] ? oSym.addTask(1, arguments.callee, [a, d]) : a.LadderDie(a);
  }, [a, a.id]);
},
        Birth: function(d, c, h, a, m, n) {
            var e = this,
                k = d + e.GetDX(),
                i = c + e.GetDY(h, a, m),
                l = e.prototype,
                g = i - e.height,
                b = e.id = "P_" + Math.random(),
                j = e.zIndex += 3 * h,
                f = NewEle(0, "div", "position:absolute");
                e.randomnum=Math.random()*100;
            e.EleShadow=NewImg(0, ShadowPNG, e.getShadow(e), f);
            NewImg(0, e.PicArr[e.NormalGif], "", f);
            e.pixelLeft = k;
            e.pixelRight = k + e.width;
            e.pixelTop = g;
            e.pixelBottom = g + e.GetDBottom();
            e.opacity = 1;
            e.InitTrigger(e, b, e.R = h, e.C = a, e.AttackedLX = k + e.beAttackedPointL, e.AttackedRX = k + e.beAttackedPointR);
            $P[b] = e;
            $P.length += 1;
            e.BirthStyle(e, b, f, {
                    left: k + "px",
                    top: g + "px",
                    zIndex: j
                },
                n);
			e.EleBody=$(e.id).childNodes[1];
			e.Ele=$(e.id);
            (oGd.add(e, h + "_" + a + "_" + e.PKind)||e.randomnum<e.jinyinnum)&&(
                    e.jinyin=true,
                    e.jinyinAct&&e.jinyinAct(e)   
                );//
			e.MaxHP=e.HP;
            e.PrivateBirth(e, n)
        },
	    getFreeze: function(d, c,a) {
			d.EleBody.style.opacity=0.5;
                    oSym.addTask(a||400,
                        function(g, f, e) {
                            ClearChild(e);
                            var h = $P[g];
                            h && h.FreeFreezeTime == f && (h.FreeFreezeTime=0,h.EleBody.style.opacity=(h.FreeSlowTime?0.75:1))
                        },
                        [c, d.FreeFreezeTime = oSym.Now + (a||400), NewImg("icetrap_" + Math.random(), "images/Plants/IceShroom/icetrap.gif", d.getShadow(d), $(d.id))])
                },
        getShadow: function(a) {
            return "left:" + (a.width * 0.5 - 48) + "px;top:" + (a.height - 22) + "px"
        },
        BirthStyle: function(c, d, b, a) {
            EditEle(b, {
                    id: d
                },
                a, EDPZ)
        },
	FreeSlowTime:0,
	getSlow:function(h, f, g) {
  var d = oSym.Now + g,
    e = h.FreeSlowTime,
    c = 0;
  switch (true) {
    case !e:
	  h.AttTime+=140;
	  h.EleBody.style.opacity=0.75;
	  PlayAudio("frozen");
      h.FreeSlowTime = d;
      c = 1;
      break;
    case e < d:
      h.FreeSlowTime = d;
      PlayAudio("splat1");
      c = 1
  }
  c && oSym.addTask(g,
    function(j, i) {
      var k = $P[j];
      k && k.FreeSlowTime == i && (k.FreeSlowTime = 0,k.AttTime-=140,k.EleBody.style.opacity=(k.FreeFreezeTime?0.5:1))
    },
    [f, d])
},
	getSnowPea:function(a,d,T){
		a.getSlow(a,a.id,T);
		a.getHurt(a,3,d);
	},
        PrivateBirth: function(a) {},
        getTriggerRange: function(a, b, c) {
            return [
                [b, oS.W, 0]
            ]
        },
        getTriggerR: function(a) {
            return [a, a]
        },
        InitTrigger: function(c, b, f, a, h, g) {
            var j = {},
                i = c.getTriggerR(f),
                e = i[0],
                d = i[1];
            do {
                oT.add(e, j[e] = c.getTriggerRange(e, h, g), b)
            } while (e++ != d);
            c.oTrigger = j
        },
	    ChangeCallback:function(){},
        TriggerCheck: function(b, a) {
            this.AttackCheck2(b) && (this.canTrigger = 0, this.CheckLoop(b.id, a))
        },
        CheckLoop: function(b, c) {
            var a = this.id;
            !this.FreeFreezeTime&&this.NormalAttack(b);
            oSym.addTask(140+this.AttTime,
                function(e, f, h) {
                    var g;
                    (g = $P[e]) && g.AttackCheck1(f, h)
                },
                [a, b, c])
        },
        AttackCheck1: function(g, f) {
            var b = this,
                c = b.oTrigger,
                a = $Z[g],
                h,
                e,
                k,
                j;
            if (a && a.PZ && (h = c[a.R])) {
                k = a.ZX;
                e = h.length;
                while (e--) {
                    j = h[e];
                    if (j[0] <= k && j[1] >= k && b.AttackCheck2(a)) {
                        b.CheckLoop(g, j[2]);
                        return
                    }
                }
            }
            b.canTrigger = 1
        },
        AttackCheck2: function(c) {
            var b = c.Altitude;
            return b == 1 || b == 2
        },
        PrivateDie: function(a) {},
        BoomDie: function() {
            var a = this,
                b = a.id;
            a.oTrigger && oT.delP(a);
            a.HP = 0;
		if(oGd.$Ladder[a.R + "_" + a.C]){
		delete oGd.$Ladder[a.R + "_" + a.C]
		}
            delete $P[b];
            delete oGd.$[a.R + "_" + a.C + "_" + a.PKind];
            $P.length -= 1;
            ClearChild($(b));
            a.PrivateDie(a)
        },
        Die: function(a) {
            var b = this,
                c = b.id;
            b.oTrigger && oT.delP(b);
            b.HP = 0;
		if(oGd.$Ladder[b.R + "_" + b.C]){
		delete oGd.$Ladder[b.R + "_" + b.C]
		}
            delete $P[c];
            delete oGd.$[b.R + "_" + b.C + "_" + b.PKind];
            $P.length -= 1;
            !a && ClearChild($(c));
            b.PrivateDie(b)
        }
    }),
    oGraveBuster = InheritO(CPlants, {
        EName: "oGraveBuster",
        CName: "墓地苔",
        width: 99,
        height: 106,
        beAttackedPointR: 70,
        SunNum: 75,
        BookHandBack: 2,
        PicArr: ["images/Card/Plants/GraveBuster.png", "images/Plants/GraveBuster/0.gif", "images/Plants/GraveBuster/GraveBuster.gif" + $Random + Math.random()],
        AudioArr: ["gravebusterchomp"],
        CanGrow: function(b, a, d) {
            var c = oS.ArP;
            return c ? d > 0 && d < c.ArC[1] && ((oGd.$Crater[a + "_" + d]>1||a + "_" + d in oGd.$Tombstones) && !b[1]) : (oGd.$Crater[a + "_" + d]>1||a + "_" + d in oGd.$Tombstones) && !b[1]
        },
        getShadow: function(a) {
            return "left:" + (a.width * 0.5 - 48) + "px;top:" + (a.height) + "px"
        },
        BirthStyle: function(c, d, b, a) {
            EditEle(b, {
                    id: d
                },
                a, EDPZ)
        },
        GetDY: function(b, c, a) {
            return -30
        },
		jinyinAct:function(a){
			a.ExchangeLR2=CZombies.prototype.ExchangeLR2;
			CZombies.prototype.ExchangeLR(a,1)
		},
        InitTrigger: function() {},
        Tooltip: "把它种在墓碑上用来吞噬墓碑、弹坑",
        Produce: '墓地苔用来吃掉墓碑或弹坑<p>使用方法：<font color="#FF0000">单次使用，只对墓碑生效。</font><br>特点：<font color="#FF0000">吞噬墓碑。</font><br>精英形态：使墓碑反向，出魅惑僵尸（魅惑墓碑上可种植物）</p>他有个“老墓食”的外号',
        PrivateBirth: function(a) {
            PlayAudio("gravebusterchomp");
            oSym.addTask(420,
                function(b) {
                    var e = $P[b],
                        c,
                        d,
                        f;
                    e && (d = e.R, f = e.C,oGd.$Tombstones[c = d + "_" + f]&&e.jinyin&&PrivateTombstones1(d,f),delete oGd.$Tombstones[c],ClearChild($("dTombstones" + c)),e.Die(),oGd.$Crater[c]&&(delete oGd.$Crater[c],ClearChild($(c+"_crater")),CustomSpecial(oDoomShroom,d,f).CraterBoom=true),
                          oS.StaticCard && AppearSun(Math.floor(GetX(f) + Math.random() * 41), GetY(d), 40, 0))
                },
                [a.id])
        }
    }),
    oLawnCleaner = InheritO(CPlants, {
        EName: "oLawnCleaner",
        CName: "草地剪草机",
        width: 71,
        height: 57,
        beAttackedPointL: 0,
        beAttackedPointR: 71,
        SunNum: 0,
        PicArr: ["images/interface/LawnCleaner.png"],
        AudioArr: ["lawnmower"],
        NormalGif: 0,
        canEat: 0,
        Stature: 1,
		getHurt:function(b,a){
			var c=this;
			a!=3&&(c.canTrigger = 0,c.NormalAttack(c))
		},
        getTriggerRange: function(a, b, c) {
            return [
                [b, c, 0]
            ]
        },
        TriggerCheck: function(b, a) {
            b.beAttacked && b.Altitude > 0 && (this.canTrigger = 0, this.NormalAttack(this))
        },
        BoomDie: function() {},
        Tooltip: "最普通的草地剪草机",
        NormalAttack: function(a) {
            PlayAudio(a.AudioArr[0]);
            (function(b, c, k, j, e, g) {
                var d = oZ.getArZ(k, j, e),
                    f = d.length,
                    h;
                while (f--) {
                    (h = d[f]).getCrushed(b) && h.CrushDie()
                }
                k > c ? b.Die() : (b.pixelRight += 10, b.AttackedLX = k += 10, b.AttackedRX = j += 10, g.style.left = (b.pixelLeft += 10) + "px", oSym.addTask(1, arguments.callee, [b, c, k, j, e, g]))
            })(a, oS.W, a.AttackedLX, a.AttackedRX, a.R, $(a.id))
        }
    }),
    oPoolCleaner = InheritO(oLawnCleaner, {
        EName: "oPoolCleaner",
        CName: "池塘清扫车",
        width: 47,
        height: 64,
        beAttackedPointL: 0,
        beAttackedPointR: 47,
        SunNum: 0,
        PicArr: ["images/interface/PoolCleaner.png"],
        Tooltip: "池塘清扫车",
        AudioArr: ["pool_cleaner"]
    }),
    oBrains = InheritO(CPlants, {
        EName: "oBrains",
        CName: "脑子",
        width: 32,
        height: 31,
        beAttackedPointL: -10,
        beAttackedPointR: 32,
        SunNum: 0,
        PicArr: ["images/interface/brain.png"],
        Tooltip: "美味的脑子",
		Produce:"就是你把僵尸引到这里来的？",
        NormalGif: 0,
		Stature:1,
        InitTrigger: function() {},
        PrivateBirth: function(a) {
            a.PrivateDie = oS.BrainsNum ? (a.DieStep = Math.floor(150 / oS.BrainsNum),
                function(d) {
                    var c, b;
                    AppearSun(Math.floor((GetX(d.C) - 40) + Math.random() * 41), GetY(d.R), 50, 0);
                    (b = --oS.BrainsNum) ? (c = b * d.DieStep, $("imgFlagHead").style.left = (c - 11) + "px", $("imgFlagMeterFull").style.clip = "rect(0,157px,21px," + c + "px)") : ($("imgFlagHead").style.left = "-1px", $("imgFlagMeterFull").style.clip = "rect(0,157px,21px,0)", oP.FlagToEnd())
                }) : function(b) {
                GameOver()
            }
        },
        GetDX: function() {
            return -40
        }
    }),
oStarfruit = InheritO(CPlants, {
  EName: "oStarfruit",
  CName: "杨桃",
  width: 77,
  height: 70,
  beAttackedPointR: 57,
  SunNum: 150,
  Attack:25,
  GetDY: function(b, c, a) {
    return a[0] ? -17 : -10
  },
  PicArr: ["images/Card/Plants/Starfruit.png", "images/Plants/Starfruit/0.gif", "images/Plants/Starfruit/Starfruit.gif", "images/Plants/Starfruit/Star.gif"],
  Tooltip: "向五个方向发射小杨桃",
  jinyinAct: function(a) {
    $(a.id).style.opacity = 0.5
  },
  Produce: '杨桃可以向五个方向发射小杨桃。<p>伤害：<font color="#FF0000">中等</font><br>精英形态：攻击时有概率召唤杨桃陨石砸向地面，对全场僵尸造成较高伤害<br>范围：<font color="#FF0000">五个方向</font></p>杨桃：“嘿，哥们，有一天我去看牙医，他说我有四个牙洞。我一数，我就只有一颗牙齿！一颗牙齿长了四个牙洞？怎么会这样啊？”',
  getTriggerRange: function(e, g, f) {
    var a = this.R,
      b = GetY(a),
      c = oS.W,
      j = this.ArFlyTime,
      h = this.ArHitX,
      i,
      d = 0.5 * (g + f);
    !j && (j = this.ArFlyTime = {},
      h = this.ArHitX = {});
    switch (true) {
      case e < a:
        j[e] = [(i = b - GetY(e)) / 5, i / 3];
        h[e] = [d, d + i / 3 * 4];
        return [
          [100, c, 0]
        ];
      case e == a:
        return ([
          [100, g + 25, 4]
        ]);
      default:
        j[e] = [(i = GetY(e) - b) / 5, i / 3];
        h[e] = [d, d + i / 3 * 4];
        return [
          [100, c, 0]
        ]
    }
  },
  AttackCheck2: function(l) {
    var j = l.R;
    if (j == this.R) {
      return (l.Altitude > 0)
    }
    var q = 0,
      t = l.AttackedLX,
      b = l.AttackedRX,
      e, g, d = this.ArFlyTime,
      c = this.ArHitX,
      s = d[j],
      r = c[j],
      f = l.WalkDirection ? -1 : 1,
      k = false,
      m,
      p,
      n,
      h,
      a = l.Speed;
    while (q < s.length) {
      h = a * s[q] * f * 0.1;
      e = Math.floor(t - h);
      g = Math.floor(b - h);
      p = r[0];
      n = r[1];
      if (e + 20 < p && g - 20 > p || e < n && g > n) {
        k = true;
        break
      }++q
    }
    return (k && (l.Altitude == 1 || l.Altitude == 2))
  },
  getTriggerR: function(a) {
    return [1, oS.R]
  },
  PrivateBirth: function(d) {
    var c = d.pixelLeft + 38,
      b = c - 15,
      a = d.pixelTop + 20;
    d.BulletEle = NewImg(0, "images/Plants/Starfruit/Star.gif", "left:" + b + "px;top:" + a + "px;z-index:" + (d.zIndex + 2));
    d.BulletEle1 = NewImg(1, "images/Plants/Starfruit/Star.gif", "width:320px;height:320px;left:160px;top:-100px;z-index:" + (d.zIndex + 2))
  },
  ChangeCallback:function(d){
	  d.PrivateDie(d);
	  d.PrivateBirth(d);
  },
  PrivateDie: function(a) {
    a.BulletEle = a.BulletEle1 = null
  },
  getHurt: function(d, b, a) {
    var c = this;
    !b && c.NormalAttack();
    ((c.HP -= a) < 1||b%3) && c.Die()
  },
  SpecialHit: function(a) {//流星砸下来
    var Ele = "Boom_" + a.id;
    NewEle(Ele, "div", "position:absolute;overflow:hidden;z-index:150;width:283px;height:324px;left:550px;top:80px;background:url(images/Plants/DoomShroom/Boom.png) no-repeat", 0, EDPZ);
    oSym.addTask(20,
      function(i) {
        ClearChild(i)
      },
      [NewEle(Ele, "div", "position:absolute;z-index:20;width:900px;height:600px;left:0px;top:0px;background:#FFF;*filter:alpha(opacity=50);opacity:.5", 0, EDPZ)]);
    ImgSpriter(Ele, a.id, [
        ["0 0", 10, 1],
        ["-283px 0", 10, 2],
        ["-566px 0", 10, 3],
        ["-849px 0", 10, 4],
        ["-1132px 0", 10, 5],
        ["-1415px 0", 10, 6],
        ["-1698px 0", 10, 7],
        ["-1981px 0", 10, 8],
        ["-2264px 0", 10, 9],
        ["-2547px 0", 10, -1]
      ], 0,
      function(i, p) {
        ClearChild($(i));
      });
    PlayAudio("doomshroom");
    for (z in $Z) {
      let u = $Z[z];
      u && u.PZ && u.ZX<oS.W&&u.getHit0(u, 700, 0)
    }
  },
  NormalAttack: function() {
    var g = this,
      f = g.pixelLeft + 38,
      d = f - 15,
      b = g.pixelTop + 20,
      c = g.R,
      e = f + 15,
      a = function(j, i, h) {
        return (j && j.Altitude == 1 ? (j.getPea(j, 25, i), ClearChild(h), false) : true)
      };
    (function(h) {
      oSym.addTask(15,
        function(j) {
          var i = $(j);
          i && SetVisible(i)
        },
        [h]);
      oSym.addTask(1,
        function(m, k, l, i, j,Dire) {
          j(oZ["getZ"+Dire](m, k), 4, i) && ((m -= Dire?5:-5) < 100 ? ClearChild(i) : (i.style.left = (l -= Dire?5:-5) + "px",
		Dire&&oSym.addTask(40,function(Dire){
			  Dire&&(Dire=0)
		},[Dire]),
		oSym.addTask(1, arguments.callee, [m, k, l, i, j,Dire])))
        },
        [f, c, d, EditEle(g.BulletEle.cloneNode(false), {
            id: h
          },
          0, EDPZ), a,1])
    })("StarB" + Math.random());
    (function(h) {
      oSym.addTask(15,
        function(j) {
          var i = $(j);
          i && SetVisible(i)
        },
        [h]);
      oSym.addTask(1,
        function(m, n, l, k, i, j) {
          j(oZ.getRangeLeftZ(m, n, l), 6, i) && ((k -= 5) < -15 ? ClearChild(i) : (i.style.top = k + "px", oSym.addTask(1, arguments.callee, [m, n, GetR(k + 15), k, i, j])))
        },
        [d, e, c, b, EditEle(g.BulletEle.cloneNode(false), {
            id: h
          },
          0, EDPZ), a])
    })("StarB" + Math.random());
    (function(h) {
      oSym.addTask(15,
        function(j) {
          var i = $(j);
          i && SetVisible(i)
        },
        [h]);
      oSym.addTask(1,
        function(m, n, l, k, i, j) {
          j(oZ.getRangeLeftZ(m, n, l), 2, i) && ((k += 5) > 600 ? ClearChild(i) : (i.style.top = k + "px", oSym.addTask(1, arguments.callee, [m, n, GetR(k + 15), k, i, j])))
        },
        [d, e, c, b, EditEle(g.BulletEle.cloneNode(false), {
            id: h
          },
          0, EDPZ), a])
    })("StarB" + Math.random());
    (function(h) {
      oSym.addTask(15,
        function(j) {
          var i = $(j);
          i && SetVisible(i)
        },
        [h]);
      oSym.addTask(1,
        function(n, l, m, k, i, j) {
          j(oZ.getZ0(n, l), 7, i) && ((n += 4) > 900 || (k -= 3) < -15 ? ClearChild(i) : (SetStyle(i, {
            left: (m += 4) + "px",
            top: k + "px"
          }), oSym.addTask(1, arguments.callee, [n, GetR(k + 15), m, k, i, j])))
        },
        [f, c, d, b, EditEle(g.BulletEle.cloneNode(false), {
            id: h
          },
          0, EDPZ), a])
    })("StarB" + Math.random());
    (function(h) {
      oSym.addTask(15,
        function(j) {
          var i = $(j);
          i && SetVisible(i)
        },
        [h]);
      oSym.addTask(1,
        function(n, l, m, k, i, j) {
          j(oZ.getZ0(n, l), 1, i) && ((n += 4) > 900 || (k += 3) > 600 ? ClearChild(i) : (SetStyle(i, {
            left: (m += 4) + "px",
            top: k + "px"
          }), oSym.addTask(1, arguments.callee, [n, GetR(k + 15), m, k, i, j])))
        },
        [f, c, d, b, EditEle(g.BulletEle.cloneNode(false), {
            id: h
          },
          0, EDPZ), a])
    })("StarB" + Math.random());
    g.jinyin && Math.random() * 100 < 2 && (PlayAudio("portal"),oSym.addTask(300, function(h) {
      if (!$P[g.id]) return;
      oSym.addTask(1,
        function(j) {
          var i = $(j);
          i && SetVisible(i)
        },
        [h]);
      oSym.addTask(1,
        function(n, m, k, i) {
          ((n += 6) > 500 || (k += 3) > 350 ? (ClearChild(i), g.SpecialHit(g)) : (SetStyle(i, {
            left: (m += 6) + "px",
            top: k + "px"
          }), oSym.addTask(1, arguments.callee, [n, m, k, i])))
        },
        [160, 175, -100, EditEle(g.BulletEle1.cloneNode(false), {
            id: h
          },
          0, EDPZ)])
    }, ["StarB" + Math.random()]))
  }
}),
    oPeashooter = InheritO(CPlants, {
        EName: "oPeashooter",
        CName: "豌豆射手",
        width: 71,
        height: 71,
        beAttackedPointR: 51,
        SunNum: 100,
        BKind: 0,
		PeaDire:0,
		PeaKind:0,
		level:1,
        AudioArr: ["splat1", "splat2", "splat3", "plastichit", "shieldhit", "shieldhit2"],
        PicArr: ["images/Card/Plants/Peashooter.png", "images/Plants/Peashooter/0.gif", "images/Plants/Peashooter/Peashooter.gif", "images/Plants/PB00.gif", "images/Plants/PeaBulletHit.gif"],
        Tooltip: "向敌人射出豌豆",
        Produce: '豌豆射手，你的第一道防线。它们通过发射豌豆来攻击僵尸。<br>精英形态：点击可额外发射豌豆，但会扣自身血，若被点击死亡则召唤一个非精英豌豆射手僵尸<p>伤害：<font color="#FF0000">中等</font></p>一棵植物，怎么能如此快地生长，并发射如此多的豌豆呢？豌豆射手：“努力工作，奉献自己，再加上一份阳光，高纤维和二氧化碳均衡搭配，这种健康早餐让一切成为可能。”',
        PrivateBirth: function(a) {
            a.BulletEle = NewImg(0, a.PicArr[3], "left:" + (a.AttackedLX - 40) + "px;top:" + (a.pixelTop + 3) + "px;visibility:hidden;z-index:" + (a.zIndex + 2))
        },
        PrivateDie: function(a) {
            a.BulletEle = null;
            ClearChild($("oAttack_" + a.id));
        },
ChangeCallback:function(d){
	a.PrivateBirth(a);
	ClearChild($("oAttack_" + a.id));
	if(a.jinyin){
	NewEle(
      "oAttack_" + a.id,
      "div",
      "left:" +
      (a.AttackedLX - 20) +
      "px;top:" +
      (a.pixelTop - 10) +
      "px;position:absolute;width:97px;height:87px;z-index:150",
      0,
      EDPZ);
	}
  },
        jinyinAct:function(a){
      let s = NewEle(
      "oAttack_" + a.id,
      "div",
      "left:" +
      (a.AttackedLX - 20) +
      "px;top:" +
      (a.pixelTop - 10) +
      "px;position:absolute;width:97px;height:87px;z-index:150",
      0,
      EDPZ);
            $(a.id).style.opacity=0.7;
            s.onclick=function(){
                !(a.dianji||a.FreeFreezeTime)&&(a.NormalAttack(a),
                a.dianji=true,
				a.getHurt(a,0,15),a.HP<=1?(CustomZombie(oPeaZombie,a.R,a.C,1).jinyinnum=0):oSym.addTask(30,function(a){
                a.dianji=false
                },[a]));
            }
        },
        NormalAttack: function() {
            var a = this,
                b = "PB" + Math.random();
            EditEle(a.BulletEle.cloneNode(false), {
                    id: b
                },
                0, EDPZ);
            oSym.addTask(15,
                function(d) {
                    var c = $(d);
                    c && SetVisible(c)
                },
                [b]);
            oSym.addTask(1,
                function(f, j, h, c, n, i, m, k, o, g) {
                    var l, e = GetC(n),
                        d = oZ["getZ" + c](n, i);
                    m == 0 && g[i + "_" + e] && k != e && (PlayAudio("firepea"), m = 1, h = 40, k = e, j.src = "images/Plants/PB" + m + c + ".gif");
                    d && d.Altitude == 1 ? (d[{
                        "-1": "getSnowPea",
                        0: "getPea",
                        1: "getFirePea"
                    } [m]](d, h*a.level,c),(SetStyle(j, {
                        left: o + 28 + "px",
                        width: "52px",
                        height: "46px"
                    })).src = "images/Plants/PeaBulletHit.gif", oSym.addTask(10, ClearChild, [j])) : (n += (l = !c ? 5 : -5)) < oS.W && n > 100 ? (j.style.left = (o += l) + "px", oSym.addTask(1, arguments.callee, [f, j, h, c, n, i, m, k, o, g])) : ClearChild(j)
                },
                [b, $(b), 20, a.PeaDire, a.AttackedLX, a.R, a.PeaKind, 0, a.AttackedLX - 40, oGd.$Torch])
        }
    }),
oSnowPea = InheritO(oPeashooter, {
  EName: "oSnowPea",
  CName: "寒冰射手",
  SunNum: 225,
  BKind: -1,
  power: 20,
  getFreeze:function(){},
  getSlow:function(){},
  PicArr: ["images/Card/Plants/SnowPea.png", "images/Plants/SnowPea/0.gif", "images/Plants/SnowPea/SnowPea.gif", "images/Plants/PB-10.gif", "images/Plants/PeaBulletHit.gif"],
  AudioArr: ["frozen", "splat1", "splat2", "splat3", "shieldhit", "shieldhit2", "plastichit"],
  Tooltip: "寒冰射手可造成伤害, 同时又有减速效果",
  Produce: '寒冰射手会发射寒冰豌豆来攻击敌人，并具有减速效果，有概率冻结僵尸<br>精英形态：攻击有概率发射整行的减速喷雾<br>精英特殊技能：点击它花费150阳光发射400伤害整行的减速喷雾，有冷却提示<p>伤害：<font color="#FF0000">中等，带有减速效果</font></p>人们经常告诉寒冰射手他是多么“冷酷”，或者告诫他要“冷静”。他们叫他要“保持镇静”。寒冰射手只是转转他的眼睛。其实他都听见了。',
  LoadingComplete: function(a) {
    $("oAttack_" + a.id).onclick = function() {
      (oS.SunNum>=150 || !oS.StaticCard) && (
        !oS.CardKind&&oS.StaticCard && (ESSunNum.innerHTML = +ESSunNum.innerHTML-150,oS.SunNum-=150),
        a.NormalAttack1(0),
        a.power = 0,
        $(a.id).style.opacity = 1,
        $("oAttack_" + a.id).onclick = null)
    }
  },
ChangeCallback:function(b){
	oPeashooter.prototype.ChangeCallback(b);
	if(b.jinyin){
SetStyle($(b.id + "_Bullet"),{
	left:(b.AttackRX) + "px",
	top:(b.pixelTop+5) +"px"
	});
	}
  },
  jinyinAct: function(b) {
    var B = NewEle("dskill", "div", "position:absolute;color:white;top:40px;left:10px;width:100px;font-size:16px;z-index:50", "", $(b.id));
    var A = "hp" + Math.random();
    dskill.id = A;
    var C = $(A);
	NewImg("icetrap_" + Math.random(), "images/Plants/IceShroom/icetrap.gif", "left:" + (b.width * 0.5 - 29) + "px;top:" + (b.height - 30) + "px", $(b.id));
    oSym.addTask(0, function(C, B, b) {
      B.innerHTML = b.power < 40 ? (40 - b.power) : "技能就绪！"
      oSym.addTask(50, arguments.callee, [C, B, b])
    }, [C, B, b]);
    NewEle(b.id + "_Bullet", "div", "position:absolute;visibility:hidden;width:686px;height:62px;left:" + b.AttackedRX +
      "px;top:" + (b.pixelTop + 5) + "px;background:url(images/Plants/SnowPea/FumeShroomBullet.gif);z-index:" + (b.zIndex + 1), 0, EDPZ);
    oSym.addTask(100, function(b) {
      b.HP > 1 && (b.power < 40 ? (b.power += 1) : ($(b.id).style.opacity = 0.7, b.LoadingComplete(b)));
      b.HP > 1 && oSym.addTask(100, arguments.callee, [b])
    }, [b])
  },
  PrivateBirth: function(b) {
    NewEle(
      "oAttack_" + b.id,
      "div",
      "left:" + (b.AttackedLX - 20) + "px;top:" + (b.pixelTop - 10) +
      "px;position:absolute;width:97px;height:87px;z-index:150",
      0,
      EDPZ);
    b.BulletEle = NewImg(0, b.PicArr[3], "left:" + (b.AttackedLX - 40) + "px;top:" + (b.pixelTop + 3) + "px;visibility:hidden;z-index:" + (b.zIndex + 2));
  },
  PrivateDie: function(a) {
    a.power >= 40 && a.NormalAttack1(0);
    ClearChild($("oAttack_" + a.id));
  },
  NormalAttack1: function(A) {
    PlayAudio("fume");
    var f = this,
      d = oZ.getArZ(f.AttackedLX, oS.W, f.R),
      e = d.length,
      g,
      a = f.id + "_Bullet";
while (e--) {
        (g = d[e]).Altitude < 2 && (g.getSlow(g, g.id, 1500), g.getHit1(g, !A ? 400 : 20))
      }
    oSym.addTask(1, function(f, d, g, e, a) {
      SetVisible($(a));
      ImgSpriter(a, f.id, [
          ["0 0", 9, 1],
          ["0 -62px", 9, 2],
          ["0 -124px", 9, 3],
          ["0 -186px", 9, 4],
          ["0 -248px", 9, 5],
          ["0 -310px", 9, 6],
          ["0 -372px", 9, 7],
          ["0 -434px", 9, -1]
        ], 0,
        function(i, j) {
          $P[j] ? SetHidden($(i)) : ClearChild($(i))
        });
    }, [f, d, g, e, a])
  },
  NormalAttack: function() {
    var a = this,
      b = "PB" + Math.random();
    a.jinyin && Math.random() * 100 > 80 && a.NormalAttack1(1);
    EditEle(a.BulletEle.cloneNode(false), {
        id: b
      },
      0, EDPZ);
    oSym.addTask(15,
      function(d) {
        var c = $(d);
        c && SetVisible(c)
      },
      [b]);
    oSym.addTask(1,
      function(f, j, h, c, n, i, m, k, o, g) {
        var l, e = GetC(n),
          d = oZ["getZ" + a.PeaDire](n, i);
        m < 1 && g[i + "_" + e] && k != e && (c = 50,h = 40,k = e);
        d && d.Altitude == 1 ? (d[{
          "-1": "getSnowPea",
          0: "getFreezePea",
          1: "getFreezePea"
        } [m]](d, h, c), (SetStyle(j, {
          left: o + 28 + "px",
          width: "52px",
          height: "46px"
        })).src = "images/Plants/PeaBulletHit.gif", oSym.addTask(10, ClearChild, [j])) : (n += (l = !c ? 5 : -5)) < oS.W && n > 100 ? (j.style.left = (o += l) + "px", oSym.addTask(1, arguments.callee, [f, j, h, c, n, i, m, k, o, g])) : ClearChild(j)
      },
      [b, $(b), 25, a.PeaDire, a.AttackedLX, a.R, Math.random() * 100 > 5 ? -1 : 0, 0, a.AttackedLX - 40, oGd.$Torch])
  }
}),
    oRepeater = InheritO(oPeashooter, {
        EName: "oRepeater",
        CName: "双发射手",
        width: 73,
        height: 71,
        beAttackedPointR: 53,
        SunNum: 250,
		PeaDire:0,
        jinyinAct:function(){},
        PicArr: ["images/Card/Plants/Repeater.png", "images/Plants/Repeater/0.gif", "images/Plants/Repeater/Repeater.gif", "images/Plants/PB00.gif", "images/Plants/PeaBulletHit.gif"],
        AudioArr: ["splat1", "splat2", "splat3", "plastichit", "shieldhit", "shieldhit2"],
        Tooltip: "一次发射2~3颗豌豆",
        Produce: '双发射手可以一次发射2~3颗豌豆<br>精英形态：攻击额外发射速度不同的豌豆，速度越快伤害越高<p>伤害：<font color="#FF0000">中等(每颗)</font><br>发射速度：<font color="#FF0000">2～3倍</font></p>双发射手很凶悍，他是在街头混大的。他不在乎任何人的看法，无论是植物还是僵尸，他打出豌豆，是为了让别人离他远点。其实呢，双发射手一直暗暗地渴望着爱情。',
		jinyinAct:function(a){
			a.AttTime=100;
		},
ChangeCallback:function(b){
	b.BulletEle=null;
	b.PrivateBirth(b);
  },
        NormalAttack1: oPeashooter.prototype.NormalAttack,
		NormalAttack2: function() {
            var a = this,
                b = "PB" + Math.random();
            EditEle(a.BulletEle.cloneNode(false), {
                    id: b
                },
                0, EDPZ);
            oSym.addTask(15,
                function(d) {
                    var c = $(d);
                    c && SetVisible(c)
                },
                [b]);
            oSym.addTask(1,
                function(f, j, h, c, n, i, m, k, o, g,BSpeed) {
                    var l, e = GetC(n),
                        d = oZ["getZ" + c](n, i);
                    m == 0 && g[i + "_" + e] && k != e && (PlayAudio("firepea"), m = 1, h = 10, k = e, j.src = "images/Plants/PB" + m + c + ".gif");
                    d && d.Altitude == 1 ? (d[{
                        "-1": "getSnowPea",
                        0: "getPea",
                        1: "getFirePea"
                    } [m]](d,Math.round(h*BSpeed),c),(SetStyle(j, {
                        left: o + 28 + "px",
                        width: "52px",
                        height: "46px"
                    })).src = "images/Plants/PeaBulletHit.gif", oSym.addTask(10, ClearChild, [j])) : (n += (l = !c ?BSpeed:-BSpeed)) < oS.W && n > 100 ? (j.style.left = (o += l) + "px", oSym.addTask(1, arguments.callee, [f, j, h, c, n, i, m, k, o, g,BSpeed])) : ClearChild(j)
                },
                [b, $(b), 5,a.PeaDire, a.AttackedLX, a.R, a.PeaKind, 0, a.AttackedLX - 40, oGd.$Torch,Math.random()*3+3])
        },
        NormalAttack: function(a) {
            oSym.addTask(0,
                function(d, b) {
                    var c = $P[d];
                    c && (c.NormalAttack1(),c.jinyin&&c.NormalAttack2());
                    --b && oSym.addTask(15, arguments.callee, [d, b])
                },
                [this.id, Math.round(Math.random()*1+2)])
        }
    }),
    oThreepeater = InheritO(oPeashooter, {
        EName: "oThreepeater",
        CName: "三线射手",
        width: 73,
        height: 80,
        beAttackedPointR: 53,
        SunNum:350,
		coolTime:15,
        PeaKind:0,
		AttTime:100,
        PicArr: ["images/Card/Plants/Threepeater.png", "images/Plants/Threepeater/0.gif", "images/Plants/Threepeater/Threepeater.gif", "images/Plants/PB00.gif", "images/Plants/PeaBulletHit.gif"],
        AudioArr: ["splat1", "splat2", "splat3", "plastichit", "shieldhit", "shieldhit2"],
        Tooltip: "散射水波型子弹，攻速变慢",
        Produce: '散射水波型子弹，攻速变慢。<p>精英形态：三条线发射能分裂的大豌豆<br>伤害：<font color="#FF0000">普通(每颗)</font><br>范围：<font color="#FF0000">全图</font></p>N线射手喜欢读书，下棋和在公园里呆坐。他也喜欢演出，特别是现代爵士乐。“我正在寻找我生命中的另一半，”他说。N线射手一直对杨桃心存爱意。',
        getTriggerR: function(a) {
            return [a > 2 ? a - 1 : 1, a < oS.R ? Number(a) + 1 : a]
        },
	ChangeCallback:function(b){
	b.PrivateDie(b);
	b.PrivateBirth(b);
  },
NormalAttack: function() {
    var g = this,
      f = g.pixelLeft + 58,
      d = f - 35,
      b = g.pixelTop + 20,
      c = g.R,
      e = f + 15,
      a = function(j, h, a, i,Top) {
        return (j && j.Altitude == 1 ? (j[{
          0: "getPea",
          1: "getFirePea"
        } [a]](j, i, 0), (SetStyle(h, {
          left: j.ZX - 12 + "px",
          width: "52px",
          top:Top+"px",
          height: "46px"
        })).src = "images/Plants/PeaBulletHit.gif", oSym.addTask(10, ClearChild, [h]), false) : true)
      };
    (function(h, N) {
    oSym.addTask(0,
        function(j) {
          var i = $(j);
          i && SetVisible(i)
        },
        [h]);
      oSym.addTask(1,
        function(n, l, m, k, i,j,N, A, I) {
          A == 0 && oGd.$Torch[GetR(k) + "_" + GetC(n)] && (A = 1, I = 40, i.src = "images/Plants/PB" + A + "0.gif");
          j(oZ.getZ0(n, l), i, A, I,k) && ((n += 4) > 900 || (k += N) > 600 || k < -15 ? ClearChild(i) : (SetStyle(i, {
            left: (m += 4) + "px",
            top: k + "px"
          }), oSym.addTask(1, arguments.callee, [n, GetR(k + 15), m, k, i,j,N, A, I])))
        },
        [f, c, d, b, EditEle(g.BulletEle.cloneNode(false), {
            id: h
          },
          0, EDPZ),a,N,0,20]);
      ++N <= 3&&$P[g.id]&& oSym.addTask(10, arguments.callee, ["StarB0" + Math.random(), N]);
    })("StarB0" + Math.random(), -3)
  },
        jinyinAct:function(a){
		a.AttTime=0;
    a.PrivateBirth=function(f) {
    var e = f.AttackedLX,
      d = e - 40,
      a, c = f.oTrigger,
      b;
    f.BulletClass = [];
    f.BulletEle = [];
    for (b in c) {
      f.BulletClass.push(NewO({
        X: e,
        R: b,
        D: 0,
        Attack: 20,
        Kind: 0,
        ChangeC: 0,
        pixelLeft: d,
        F: oGd.MB1
      }));
      f.BulletEle.push(NewImg(0, "images/Plants/PB00.gif", "left:" + d + "px;top:" + (GetY(b) - 80) + "px;visibility:hidden;width:84px;heiget:51px;z-index:" + (3 * b + 2)))
    };
    var e = f.AttackedLX,
      b;
    f.BulletEle1 = (NewImg(0, "images/Plants/PB00.gif", "visibility:hidden;z-index:" + (3 * b + 2)))
  };
          a.NormalAttack=a.NormalAttack2;
        },
        PrivateBirth: function(f) {
    var e = f.AttackedLX,
      b;
    f.BulletEle = (NewImg(0, "images/Plants/PB00.gif", "left:" + e + "px;top:" + (GetY(b) - 50) + "px;visibility:hidden;z-index:" + (3 * b + 2)))
  },
        PrivateDie: function(a) {
            a.BulletEle.length = 0;
			a.BulletEle1=null
        },
NormalAttack1: function(A, B, C, D) {//分裂子弹
    var g = this,
      d = A - 30,
      b = B - 60,
      c = GetR(B),
      e = A + 20,
      a = function(j, h, a, i, Top) {
        return (j && j.Altitude == 1 ? (j[{
		  "-1":"getSnowPea",
          0: "getPea",
          1: "getFirePea"
        } [a]](j, i, 0), (SetStyle(h, {
          left: j.ZX - 12 + "px",
          width: "52px",
          top: Top + "px",
          height: "46px"
        })).src = "images/Plants/PeaBulletHit.gif", oSym.addTask(10, ClearChild, [h]), false) : true)
      };
    (function(h, N, Img,C) {
      if (!g.BulletEle1) return;
    oSym.addTask(0,
        function(j,Img) {
          var i = $(j);
          i && (i.style.width!="52px"&&(i.src=Img),SetVisible(i))
        },[h,Img]);
      oSym.addTask(1,
        function(n, l, m, k, i, j, N, A, I) {
          A == 0 && oGd.$Torch[GetR(k) + "_" + GetC(n)] && (A = 1, I = 40, i.src = "images/Plants/PB" + A + "0.gif");
          j(oZ.getZ0(n, l), i, A, I, k) && ((n += 4) > 900 || (k += N) > 600 || k < -15 ? ClearChild(i) : (SetStyle(i, {
            left: (m += 4) + "px",
            top: k + "px"
          }), oSym.addTask(1, arguments.callee, [n, GetR(k + 15), m, k, i, j, N, A, I])))
        },
        [A, c, d, b, EditEle(g.BulletEle1.cloneNode(false), {
            id: h
          },
          0, EDPZ), a, N, C, C==1 ? 40 : 20]);
      (N += 2) <= 2 && oSym.addTask(0, arguments.callee, ["StarB1" + Math.random(), N, Img,C]);
    })("StarB1" + Math.random(), -2, D,C)
  },
		Attack2:50,
        NormalAttack2: function() {
            var a, c = this,
                d, b = 0;
            for (a in c.oTrigger) {
                EditEle(c.BulletEle[b++].cloneNode(false), {
                        id: d = "PB" + Math.random(),
                        src: a==c.R?c.PicArr[3]:"images/Plants/PB00.gif"
                },
                0,EDPZ);
                oSym.addTask(15,
                    function(f) {
                        var e = $(f);
                        e && SetVisible(e)
                    },
                    [d]);
                oSym.addTask(1,
                    function(h, l, j, e, p, k, o, m, q, i) {
                        var n, g = GetC(p),
                            f = oZ["getZ" + e](p, k);
                        o == 0 && i[k + "_" + g] && m != g && (PlayAudio("firepea"), o = 1, j*=2, m = g, l.src = "images/Plants/PB" + o + e + ".gif");
                        f && f.Altitude == 1 ? (f[{
                            "-1": "getSnowPea",
                            0: "getPea",
                            1: "getFirePea"
                        } [o]](f, j, e), c.NormalAttack1(f.AttackedRX + 1, GetY(k), o, l.src),ClearChild(l)) : (p += (n = !e ? 5 : -5)) < oS.W && p > 100 ? (l.style.left = (q += n) + "px", oSym.addTask(1, arguments.callee, [h, l, j, e, p, k, o, m, q, i])) : ClearChild(l)
                    },
                    [d, $(d), c.Attack2, c.PeaDire, c.AttackedLX, a,a == c.R?c.PeaKind:0,0,c.AttackedLX - 40,oGd.$Torch])
            }
        }
    }),
    oGatlingPea = InheritO(oPeashooter, {
        EName: "oGatlingPea",
        CName: "机枪射手",
        width: 88,
        height: 84,
        beAttackedPointR: 68,
        SunNum: 225,
        coolTime: 50,
		Attack2:20,
		back:0,
        PicArr: ["images/Card/Plants/GatlingPea.png", "images/Plants/GatlingPea/0.gif", "images/Plants/GatlingPea/GatlingPea.gif", "images/Plants/PB00.gif", "images/Plants/PeaBulletHit.gif"],
        AudioArr: ["splat1", "splat2", "splat3", "plastichit", "shieldhit", "shieldhit2"],
        Tooltip: "一次发射四颗豌豆<br>(需要双发射手)",
        Produce: '机枪射手可以一次三条线发射四颗豌豆，本行有概率是冰豆或火豆</font><p>伤害：<font color="#FF0000">中等(每颗)</font><br>发射速度：<font color="#FF0000">四倍<br>只能种在双发射手上</font></p>当机枪豌豆宣布他要参军的时候，他的父母很为他担心，他们异口同声地对他说：“亲爱的，但这太危险了。”加特林拒绝让步，“生活本就危险，”他这样回答着，此时他的眼睛里，正闪烁着钢铁般的信念。',
        PrivateBirth: function(f) {
            var e = f.AttackedLX,
                d = e - 40,
                a, c = f.oTrigger,
                b;
            f.BulletClass = [];
            f.BulletEle = [];
            for (b in c) {
                f.BulletClass.push(NewO({
                    X: e,
                    R: b,
                    D: 0,
                    Attack: 20,
                    Kind: 0,
                    ChangeC: 0,
                    pixelLeft: d,
                    F: oGd.MB1
                }));
                f.BulletEle.push(NewImg(0, "images/Plants/PB00.gif", "left:" + d + "px;top:" + (GetY(b) - 80) + "px;visibility:hidden;z-index:" + (3 * b + 2)))
            }
			oSym.addTask(1,function(c){
				var P=oGd.$[c.R+"_"+(c.C+1)+"_"+1],d;
				!c.SpecialPlant&&P&&P.EName=="oSniperPea"&&(PlayAudio("wakeup"),c.AttTime-=30,c.SpecialPlant=true);
				$P[c.id]&&oSym.addTask(1,arguments.callee,[c])
			},[f])
        },
        CanGrow: function(b, a, d) {
            var c = b[1];
            return c && c.EName == "oRepeater"
        },
        getTriggerR:function(a){
           return [a > 2 ? a - 1 : 1, a < oS.R ? Number(a) + 1 : a]
        },
		NormalAttack2:oThreepeater.prototype.NormalAttack2,
		PrivateDie:function(a){
			oThreepeater.prototype.PrivateDie(a);
			var P=oGd.$[a.R+"_"+(a.C+1)+"_"+1];
			P&&P.EName=="oSniperPea"&&P.SpecialPlant&&(P.canEat=1,P.Boom=15,P.Ele.style.opacity=1,P.AttTime+=100,P.SpecialPlant=false)
		},
		NormalAttack1:function(){},
		jinyinAct:function(){},
        PeaKind:0,
        NormalAttack: function(a) {
			var num=Math.random()*100;
			num<3&&(this.AttTime+=460,this.getHurt=function(){},PlayAudio("newspaper_rarrgh2"));
            oSym.addTask(0,
                function(d, b) {
                    var c = $P[d];
                    c && (c.NormalAttack2(),
                          c.PeaKind=Math.floor(Math.random()*3-1),
                        c.PicArr[3]="images/Plants/PB"+c.PeaKind+"0.gif");
                    --b ? oSym.addTask(num<3?5:15, arguments.callee, [d, b]) : num<3&&c&&(c.getHurt=CPlants.prototype.getHurt,c.AttTime-=460)
                },
                [this.id,num<3?50:4])
        }
    }),
	oSniperPea=InheritO(CPlants,{
		EName: "oSniperPea",
        CName: "狙击手",
        width: 88,
        height: 84,
        beAttackedPointR: 68,
        SunNum: 200,
        coolTime: 50,
		AttTime:360,//460+140cs
		Boom:0,
		Attack:300,
		BoomAttack:1000,
        PicArr: ["images/Card/Plants/GatlingPea.png", "images/Plants/GatlingPea/0.gif", "images/Plants/GatlingPea/GatlingPea.gif", "images/Plants/PB00.gif", "images/Plants/PeaBulletHit.gif"],
        AudioArr: ["splat1", "splat2", "splat3", "plastichit", "shieldhit", "shieldhit2"],
        Tooltip: "优先锁定场上血量最高的僵尸，每5秒对其造成300伤害，每攻击15次对下一次攻击的目标造成1000灰烬伤害",
        Produce: '狙击手锁定场上血量最高的僵尸，隔一段时间对其造成较高伤害，每攻击18次对下一次攻击的目标造成暴击，若后一格植物为机枪射手，两者都会得到增强<br>伤害：<font color="#FF0000">高(300/1000)</font><br><font color="#FF0000">只能种在双发射手上</font><br>机枪射手和狙击手曾是好友，他们曾一起生活、一起鬼混。<br>但是，现实给他们分出两条路，而狙击手选择了与其好友截然不同的一条，从此决定了它一生的道路。',
		checkTarget:function(a) {
  var TargeteachR = [];
  PlayAudio("portal");
  for (let i = 1; i <= oS.R; i++) {
    var b = oZ.getArZ(0, oS.W, i);
    b.sort(function(d, c) {
      return (c.HP + c.OrnHP) - (d.OrnHP + d.HP)
    });
    b.length&&b[0].beAttacked&& TargeteachR.push(b[0])
  }
  TargeteachR.sort(function(d, c) {
    return (c.HP + c.OrnHP) - (d.OrnHP + d.HP)
  });
  if (!TargeteachR.length) return;		
  a.Target = TargeteachR[0];
  var BulletImg = NewImg(0, a.Boom + 1 >= 16 ? "images/Plants/PotatoMine/PotatoMineNotReady.gif" : "images/Plants/PB00.gif", "z-index:25;"+a.Target.getShadow(a.Target), a.Target.Ele);
  BulletImg.id = "P_" + a.id;
},
	PrivateDie:function(a){
		ClearChild($("P_" + a.id));
		var P=oGd.$[a.R+"_"+(a.C-1)+"_"+1];
		P&&P.EName=="oGatlingPea"&&P.SpecialPlant&&(P.AttTime+=30,P.SpecialPlant=false);
	},
	CanGrow:oGatlingPea.prototype.CanGrow,
NormalAttack:function(a){
  var a = this,
    b = a.id;
  (!a.Target || (a.Target && (!$Z[a.Target.id] || !a.Target.beAttacked || !a.Target.PZ))) && a.checkTarget(a);
  PlayAudio("potato_mine");
  a.Target && (++a.Boom >= 16 ? (a.Target.getExplosion(a.BoomAttack), a.Boom = 0, PlayAudio("cherrybomb"),
      (!$Z[a.Target.id] || !a.Target.beAttacked)?ClearChild($("P_" + a.id)):$("P_" + a.id).src="images/Plants/PB00.gif",
      oSym.addTask(100, ClearChild, [NewImg(0, "images/Plants/PotatoMine/PotatoMine_mashed.gif", "left:" + (a.Target.ZX + 10) + "px;top:" + (a.Target.pixelTop + 20) + "px;z-index:25;", EDPZ)])) :
    a.Target.getHit0(a.Target, 300, 0), (!$Z[a.Target.id] || !a.Target.beAttacked) && ClearChild($("P_" + a.id)));
	a.Boom + 1 >= 19&&$("P_" + a.id)&&($("P_" + a.id).src="images/Plants/PotatoMine/PotatoMineNotReady.gif");
  (!a.Target || (a.Target && (!$Z[a.Target.id] || !a.Target.beAttacked || !a.Target.PZ))) && a.checkTarget(a);
},
		getTriggerRange: function(a, b, c) {
            return [
                [0, oS.W, 0]
            ]
        },
		PrivateBirth:function(a){
			$(a.id).childNodes[1].style.filter = 'brightness(50%)';
			oSym.addTask(1,function(c){
				var P=oGd.$[c.R+"_"+(c.C-1)+"_"+1],d;
				!c.SpecialPlant&&P&&P.EName=="oGatlingPea"&&(PlayAudio("wakeup"),c.canEat=0,c.Boom=15,c.Ele.style.opacity=0.5,c.AttTime-=100,c.SpecialPlant=true);
				$P[c.id]&&oSym.addTask(1,arguments.callee,[c])
			},[a])
		},
		getTriggerR:function(a){
           return [1,oS.R]
        }
	}),
    oSplitPea = InheritO(oPeashooter, {
        EName: "oSplitPea",
        CName: "分裂射手",
        width: 92,
        height: 72,
        beAttackedPointR: 72,
        SunNum: 125,
        PicArr: ["images/Card/Plants/SplitPea.png", "images/Plants/SplitPea/0.gif", "images/Plants/SplitPea/SplitPea.gif", "images/Plants/PB00.gif", "images/Plants/PB01.gif", "images/Plants/PeaBulletHit.gif"],
        AudioArr: ["splat1", "splat2", "splat3", "plastichit", "shieldhit", "shieldhit2"],
        Tooltip: "前后双向发射豌豆",
        Produce: '分裂射手，可以向前后两个方向发射豌豆。<p>伤害：<font color="#FF0000">中等</font><br>范围：<font color="#FF0000">前面和后面</font><br>发射速度：<font color="#FF0000">前面为正常速度，后面为两倍速度</font><br>精英形态：<font color="#FF0000">真·分裂射手，种植时在本行左侧生成豌豆射手，在本行右侧生成反向双发，两株植物在自身死亡20秒后自动消失</font></p>分裂射手：“没错，我就是双子座。我知道，这的确很令人惊奇。不过，有两个头，或者实际上，长着一个头和一个类似头的东西，在背上，对我这条线上的防守帮助很大。”',
        GetDX: function() {
            return -55
        },
        getShadow: function(a) {
            return "left:5px;top:" + (a.height - 22) + "px"
        },
        getTriggerRange: function(a, b, c) {
            return [
                [100, b + 25, 1],
                [b + 26, oS.W, 0]
            ]
        },
        PrivateBirth: function(c) {
            var b = c.PicArr,
                a = "px;top:" + (c.pixelTop + 3) + "px;visibility:hidden;z-index:" + (c.zIndex + 2);
            c.BulletEle = [NewImg(0, b[3], "left:" + (c.AttackedLX - 40) + a), NewImg(0, b[4], "left:" + (c.AttackedRX - 16) + a)],
                c.aTri = [0, 0]
        },
	ChangeCallback:function(b){
	b.BulletEle.length = 0;
	b.PrivateBirth(b)
  },
        PrivateDie: function(a) {
			let alive;
            a.BulletEle.length = 0;
			for (i=1;i<=oS.C;i++){
				oGd.$[a.R+"_"+i+"_"+1]&&oGd.$[a.R+"_"+i+"_"+1].EName==a.EName&&oGd.$[a.R+"_"+i+"_"+1].jinyin&&(alive=true);
			}
			if(a.jinyin&&!alive){
				$P[a.leftPlantid]&&($P[a.leftPlantid].Ele.style.opacity=0.7);
				$P[a.rightPlantid]&&($P[a.rightPlantid].Ele.style.opacity=0.7);
				oSym.addTask(2000,function(a){
					$P[a.leftPlantid]&&$P[a.leftPlantid].Die()
					$P[a.rightPlantid]&&$P[a.rightPlantid].Die()
				},[a])
			}
        },
        TriggerCheck: function(b, a) {
            if (this.aTri[a]) {
                return
            }
            if (this.AttackCheck2(b)) {
                ++this.aTri[a];
                this.aTri[0] && this.aTri[1] && (this.canTrigger = 0);
                this.CheckLoop(b.id, a)
            }
        },
        AttackCheck1: function(b, f) {
            var e = this,
                c = $Z[b],
                a;
            if (c && c.PZ && (c.R == e.R)) {
                a = c.ZX > e.AttackedLX + 25 ? 0 : 1;
                f == a ? (e.AttackCheck2(c) ? e.CheckLoop(b, f) : --e.aTri[f]) : (e.aTri[a] < 1 && ++e.aTri[a], --e.aTri[f])
            } else {
                --e.aTri[f]
            }
            e.canTrigger = e.aTri[0] && e.aTri[1] ? 0 : 1
        },
		jinyinAct:function(a){
			var b=CustomSpecial(oPeashooter,a.R,0);
			b.jinyin=b.canEat=0;
			a.leftPlantid=b.id;
			b.Ele.style.opacity=1;
			var c=CustomSpecial(oRepeater2,a.R,10);
			c.AttTime=c.canEat=c.jinyin=0;
			a.rightPlantid=c.id;
		},
        CheckLoop: function(a, b) {
            !this.FreeFreezeTime&&this.NormalAttack(b);
            oSym.addTask(140+this.AttTime,
                function(c, e, g) {
                    var f;
                    (f = $P[c]) && f.AttackCheck1(e, g)
                },
                [this.id, a, b])
        },
        NormalAttack: function(c) {
            var d = this,
                e, a = c ? (oSym.addTask(15,
                    function(f) {
                        $P[f] && b(1)
                    },
                    [d.id]), d.AttackedRX - 16) : d.AttackedLX - 40,
                b = function() {
                    EditEle(d.BulletEle[c].cloneNode(false), {
                            id: e = "PB" + Math.random()
                        },
                        0, EDPZ);
                    oSym.addTask(15,
                        function(g) {
                            var f = $(g);
                            f && SetVisible(f)
                        },
                        [e]);
                    oSym.addTask(1,
                        function(i, m, k, f, q, l, p, n, r, j) {
                            var o, h = GetC(q),
                                g = oZ["getZ" + f](q, l);
                            p == 0 && j[l + "_" + h] && n != h && (PlayAudio("firepea"), p = 1, k = 40, n = h, m.src = "images/Plants/PB" + p+"0.gif");
                            g && g.Altitude == 1 ? (g[{
                                "-1": "getSnowPea",
                                0: "getPea",
                                1: "getFirePea"
                            } [p]](g, k, f), (SetStyle(m, {
                                left: r + 28 + "px",
                                width: "52px",
                                height: "46px"
                            })).src = "images/Plants/PeaBulletHit.gif", oSym.addTask(10, ClearChild, [m])) : (q += (o = !f ? 5 : -5)) < oS.W && q > 100 ? (m.style.left = (r += o) + "px", oSym.addTask(1, arguments.callee, [i, m, k, f, q, l, p, n, r, j])) : ClearChild(m)
                        },
                        [e, $(e), 20, c, d.AttackedLX, d.R, 0, 0, a, oGd.$Torch])
                };
            b()
        }
    }),
    oSunFlower = InheritO(CPlants, {
        EName: "oSunFlower",
        CName: "向日葵",
        width: 73,
        height: 74,
        beAttackedPointR: 53,
        SunNum: 50,
		MaxDropSunNum:0,
        PicArr: ["images/Card/Plants/SunFlower.png", "images/Plants/SunFlower/0.gif", "images/Plants/SunFlower/SunFlower1.gif", "images/Plants/SunFlower/SunFlower.gif"],
        Tooltip: "提供你额外的阳光",
        Produce: '向日葵，为你生产额外阳光的经济作物。尝试尽可能多种植吧！</font></p>精英形态：每次多生产1～2个小阳光<p>阳光产量：<font color="#FF0000">中等</font></p>向日葵情不自禁地和着节拍起舞。是什么节拍呢？嗨，是大地自己用来提神的爵士节拍，这种频率的节拍，只有向日葵才能听到。',
        BirthStyle: function(c, e, b, a) {
            var d = b.childNodes[1];
            d.src = "images/Plants/SunFlower/SunFlower.gif";
            d.style.clip = "rect(0,auto,74px,0)";
            d.style.height = "148px";
            EditEle(b, {
                    id: e
                },
                a, EDPZ)
        },
        ChangePosition: function(c, a) {
            var b = c.childNodes[1];
            a ? SetStyle(b, {
                clip: "rect(74px,auto,auto,auto)",
                top: "-74px"
            }) : SetStyle(b, {
                clip: "rect(auto,auto,74px,auto)",
                top: 0
            })
        },
        PrivateBirth: function(a) {
            oS.ProduceSun ? oSym.addTask(500,
                function(d, c, b) {
                    $P[d] && (a.ChangePosition($(d), 1), oSym.addTask(100,
                        function(h, g, f, e) {
                            $P[h] && (a.jinyin&&(AppearSun(Math.floor(g + Math.random() * 41), f, 15, 0),
									Math.random()*100>25&&AppearSun(Math.floor(g + Math.random() * 41), f, 15, 0)),
                                    AppearSun(Math.floor(g + Math.random() * 41), f, 25, 0), oSym.addTask(100,
                                function(i) {
                                    $P[i] && a.ChangePosition($(i), 0)
                                },
                                [h]), oSym.addTask(2400, e, [h, g, f]))
                        },
                        [d, c, b, arguments.callee]))
                },
                [a.id, GetX(a.C) - 40, GetY(a.R)]) : (a.getHurt = function(f, c, b) {
                var e = this;
                switch (c) {
                    case 0:
                        var d = (e.HP -= b);
                        !(d % 100) && (AppearSun(Math.floor(GetX(e.C) - 40 + Math.random() * 41), GetY(e.R), 25, 0), 
						e.MaxDropSunNum-=25,
						oSym.addTask(50,
                            function(h, g) {
                                AppearSun(Math.floor(GetX(h) - 40 + Math.random() * 41), GetY(g), 25, 0);
								e.MaxDropSunNum-=25
                            },
                            [e.C, e.R])),d < 1 ? e.Die() : oSym.addTask(50,
                            function(h, g) {
                                !(d % 100) && (AppearSun(Math.floor(GetX(h) - 40 + Math.random() * 41), GetY(g), 25, 0),e.MaxDropSunNum-=25)
                            },
                            [e.C, e.R]);
                        break;
                    case 3:                   
                        var d = (e.HP -= b);
                        !(d % 100) && (AppearSun(Math.floor(GetX(e.C) - 40 + Math.random() * 41), GetY(e.R), 25, 0),e.MaxDropSunNum-=25,oSym.addTask(50,
                            function(h, g) {
                                AppearSun(Math.floor(GetX(h) - 40 + Math.random() * 41), GetY(g), 25, 0);
								e.MaxDropSunNum-=25
                            },
                            [e.C, e.R]));
						d < 1 ? e.Die() : oSym.addTask(50,
                            function(h,g) {
                              !(d % 100) &&(AppearSun(Math.floor(GetX(h) - 40 + Math.random() * 41), GetY(g), 25, 0),e.MaxDropSunNum-=25)
                            },
                            [e.C, e.R]);
                        break;
                    default: // 如果是非自然原因死亡，直接把剩余价值压榨出来
                        if (e.HP > 0) AppearSun(Math.floor(GetX(e.C) - 40 + Math.random() * 41), GetY(e.R), Math.floor(e.HP / 1.5 / 25) * 25, 0);
						e.MaxDropSunNum=0;
                        e.Die();
                }
            },a.MaxDropSunNum=200)
        },
		PrivateDie:function(a){
			a.MaxDropSunNum>0&&AppearSun(Math.floor(GetX(a.C) - 40 + Math.random() * 41), GetY(a.R), a.MaxDropSunNum, 0)
		},
		BoomDie:function(){
			var a=this;
			a.getHurt(a,2)
		},
        InitTrigger: function() {}
    }),
    oTwinSunflower = InheritO(oSunFlower, {
        EName: "oTwinSunflower",
        CName: "双子向日葵",
        width: 83,
        height: 84,
        beAttackedPointR: 63,
        SunNum: 150,
        coolTime: 50,
        PicArr: ["images/Card/Plants/TwinSunflower.png", "images/Plants/TwinSunflower/0.gif", "images/Plants/TwinSunflower/TwinSunflower1.gif", "images/Plants/TwinSunflower/TwinSunflower.gif"],
        Tooltip: "一次提供两倍于向日葵的阳光量<br>(需要向日葵)",
        Produce: '双子向日葵的阳光产量是普通向日葵的两倍。</font></p>阳光产量增加，小概率给一个小向日葵卡牌<p>阳光产量：<font color="#FF0000">双倍<br>只能种在普通向日葵上</font></p>这是一个疯狂的夜晚，禁忌的科学技术，让双子向日葵来到了这个世界。电闪雷鸣，狂风怒吼，都在表示着这个世界对他的拒绝。但是一切都无济于事，双子向日葵他却仍然活着！',
        CanGrow: function(b, a, d) {
            var c = b[1];
            return c && c.EName == "oSunFlower"
        },
        BirthStyle: function(c, e, b, a) {
            var d = b.childNodes[1];
            d.src = "images/Plants/TwinSunflower/TwinSunflower.gif";
            d.style.clip = "rect(0,auto,84px,0)";
            d.style.height = "168px";
            EditEle(b, {
                    id: e
                },
                a, EDPZ)
        },
        ChangePosition: function(c, a) {
            var b = c.childNodes[1];
            a ? SetStyle(b, {
                clip: "rect(84px,auto,auto,auto)",
                top: "-84px"
            }) : SetStyle(b, {
                clip: "rect(auto,auto,84px,auto)",
                top: 0
            })
        },
        PrivateBirth: function(a) {
            var b = GetX(a.C);
            oSym.addTask(500,
                function(f, d, c, e) {
                    $P[f] && (a.ChangePosition($(f), 1), oSym.addTask(100,
                        function(k, h, g, j, i) {
                            AppearSun(Math.floor(h + Math.random() * 21), j, 25, 0),
                            AppearSun(Math.floor(g + Math.random() * 21), j, 25, 0),
                            AppearSun(Math.floor(g + Math.random() * 21), j, 50, 0),
                        Math.random()*100>96&&AppearCard(a.pixelLeft, a.pixelTop, oSunFlower, 0, 1500),
                                oSym.addTask(100,
                                    function(l) {
                                        $P[l] && a.ChangePosition($(l), 0)
                                    },
                                    [k]),
                                oSym.addTask(2400, i, [k, h, g, j])
                        },
                        [f, d, c, e, arguments.callee]))
                },
                [a.id, b - 40, b - 20, GetY(a.R)])
        }
    }),
    oFlowerPot = InheritO(CPlants, {
        EName: "oFlowerPot",
        CName: "花盆",
        width: 72,
        height: 68,
        beAttackedPointR: 52,
        SunNum: 0,
        BookHandBack: 5,
        PicArr: ["images/Card/Plants/FlowerPot.png", "images/Plants/FlowerPot/0.gif", "images/Plants/FlowerPot/FlowerPot.gif"],
        PKind: 0,
        Stature: -1,
        GetDY: function(b, c, a) {
            return 6
        },
        CanGrow: function(e, d, f) {
            var c = d + "_" + f,
                b = oGd.$LF[d],
                a = f < 1 || f > 9;
            return b % 2 ? b < 3 ? !(a || e[1] || e[2] || e[0] || oGd.$Crater[c] || oGd.$Tombstones[c]==1) : !(a || e[0] || oGd.$Crater[c]) : 0
        },
        Tooltip: "可以让植物栽种在屋顶上",
        Produce: '花盆可以让你在屋顶上种植植物。<p>特点：<font color="#FF0000">允许你在屋顶上种植</font></p>“我是一个让植物栽种的花盆，但我也是一棵植物。是不是很意外？',
        InitTrigger: function() {}
    }),
    oLilyPad = InheritO(oFlowerPot, {
        BookHandBack: 4,
        zIndex: -1,
        Stature: -1,
        EName: "oLilyPad",
        CName: "睡莲",
        width: 79,
        height: 58,
		SunNum:25,
        beAttackedPointR: 59,
        PicArr: ["images/Card/Plants/LilyPad.png", "images/Plants/LilyPad/0.gif", "images/Plants/LilyPad/LilyPad.gif"],
        getShadow: function(a) {
            return "left:-8px;top:25px"
        },
        jinyinAct:function(a){
                $(a.id).style.opacity=0.5;
                a.canEat=0
        },
        CanGrow: function(c, b, d) {
            var a = b + "_" + d,
                ArP = oS.ArP;
            if (ArP) {
                return d > 0 && d < ArP.ArC[1] && oGd.$LF[b] == 2 && (!c[0]||(c[0].EName==this.EName&&!c[0].jinyin)) && !c[1] && !oGd.$Crater[a]
            } else {
                return !(d < 1 || d > 9 || oGd.$LF[b] - 2 || (c[0]&&(c[0].EName!=this.EName||c[0].jinyin)) || c[1] || oGd.$Crater[a])
            }
        },
        Tooltip: "使你能够将非水生植物种在上面",
        Produce: '睡莲可以让你种植非水生植物在它上面。</font></p>精英形态：虚化，不可被啃食<p>特点：<font color="#FF0000">非水生植物可以种植在它上面<br>必须种植在水面</font></p>睡莲从不抱怨，它也从来不想知道发生了什么事。在它身上种植物，它也不会说什么。难道，它有什么惊奇想法或者可怕的秘密？是渴望拥有能开阔视野（或者别的用处）的第三只眼睛？还是它已经知晓自己在另一个虚拟宇宙中的身份？没人知道。睡莲把这些都埋藏在心底。'
    }),
    oPotatoMine = InheritO(CPlants, {
        EName: "oPotatoMine",
        CName: "土豆雷",
        width: 75,
        height: 55,
        beAttackedPointR: 55,
        SunNum:50,
        coolTime: 30,
        Stature: -1,
        CanGrow: function(d, c, f) {
            var b = c + "_" + f,
                a = oGd.$LF[c],
                e = oS.ArP;
            if (e) {
                switch (a) {
                    case 0,2:
                        return false;
                    case 1:
                        return (f > 0 && f < e.ArC[1] && !(d[1]&&(d[1].EName!=this.EName||d[1].jinyin) || oGd.$Crater[b] || oGd.$Tombstones[b]==1));
                    case 3:
                        return (f > 0 && f < e.ArC[1] && d[0] && !(d[1]&&(d[1].EName!=this.EName||d[1].jinyin)))
                }
            } else {
                switch (a) {
                    case 0,2:
                        return false;
                    case 1:
                        return (!(f < 1 || f > 9 || d[1] || oGd.$Crater[b] || oGd.$Tombstones[b]==1));
                    case 3:
                        return (d[0] && !(d[1]&&(d[1].EName!=this.EName||d[1].jinyin)))
                }
            }
        },
        PicArr: ["images/Card/Plants/PotatoMine.png", "images/Plants/PotatoMine/0.gif", "images/Plants/PotatoMine/PotatoMine.gif", "images/Plants/PotatoMine/PotatoMineNotReady.gif", "images/Plants/PotatoMine/PotatoMine_mashed.gif", "images/Plants/PotatoMine/ExplosionSpudow.gif"],
        Tooltip: "敌人接触后爆炸<br>需要时间安放",
        Produce: '土豆雷具有强大的威力，但是他们需要点时间来武装自己。你应把他们种在僵尸前进的路上，当他们一被接触就会发生爆炸</font><br>精英形态：立刻出土，爆炸后向右在前方无植物的格子上分裂至多两个土豆雷<br>伤害：<font color="FF0000">巨大</font><br>范围：<font color="#FF0000">一个小区域内的所有僵尸</font><br>使用方法：<font color="#FF0000">单独使用，需要一定准备时间才能起作用。</font><br>一些人说土豆雷很懒，因为他总是把所有事情留到最后。土豆雷才没空理他们，他正忙着考虑他的投资战略呢。',
        Status: 0,
        AudioArr: ["potato_mine"],
        canTrigger: 0,
        BirthStyle: function(d, e, c, b, a) {
            c.childNodes[1].src = !a ? "images/Plants/PotatoMine/PotatoMineNotReady.gif" : (
                function() {
                    d.Status = 1;
                    d.canTrigger = 1;
                    d.getHurt = d.getHurt2
                }(), "images/Plants/PotatoMine/PotatoMine.gif");
            EditEle(c, {
                    id: e
                },
                b, EDPZ)
        },
        getHurt2: function(d, b, a) {
            var c = this;
            b > 2 ? (c.HP -= a) < 1 && c.Die() : !c.FreeFreezeTime&&(c.NormalAttack(c.pixelLeft-50, c.pixelRight+50, c.R))
        },
        PrivateBirth: function(b, a) {
            !a && oSym.addTask(b.jinyin?0:1500,
                function(d) {
                    var c = $P[d];
                    c && ($(d).childNodes[1].src = "images/Plants/PotatoMine/PotatoMine.gif", c.Status = 1, c.canTrigger = 1, c.getHurt = c.getHurt2)
                },
                [b.id])
        },
        getTriggerRange: function(a, b, c) {
            return [
                [b, c, 0]
            ]
        },
        TriggerCheck: function(e, c) {
            var a = this.R,
                b = this.C;
            e.beAttacked && e.Altitude < 2 &&!this.FreeFreezeTime&&!oGd.$[a + "_" + b + "_2"] && this.NormalAttack(this.pixelLeft-50,this.pixelRight+50, this.R)
        },
        NormalAttack: function(j, h, e) {
            var g = this,
                b = g.id,
                d = $(b),
                c = oZ.getArZ(j, h, e),
                f = c.length,
                num=0,
				maxnum=Math.floor(Math.random()*2+1),
                a;
            while (f--) {
                (a = c[f]).Altitude < 2 && a.getThump(1400)
            }
        for(i=g.C;i<=9;i++){
            !oGd.$[g.R+"_"+i+"_1"]&&g.CanGrow(oGd.$[g.R+"_"+i],g.R,i)&&g.jinyin&&num++<maxnum&&(CustomSpecial(oPotatoMine,g.R,i).jinyin=0);
        }
            g.Die(1);
            PlayAudio("potato_mine");
            EditEle(d.childNodes[1], {
                src: "images/Plants/PotatoMine/PotatoMine_mashed.gif"
            }, {
                width: "132px",
                height: "93px",
                left: "-40px",
                top: "-20px"
            });
            NewImg(0, "images/Plants/PotatoMine/ExplosionSpudow.gif", "left:-90px;top:-40px", d);
            oSym.addTask(200,
                function(i) {
                    ClearChild(i.lastChild);
                    oSym.addTask(100, ClearChild, [i])
                },
                [d])
        }
    }),
    oTorchwood = InheritO(CPlants, {
        EName: "oTorchwood",
        CName: "火炬树桩",
        width: 73,
        height: 83,
        beAttackedPointR: 53,
        SunNum: 175,
		HP:500,
		getFreeze:function(){},
        PicArr: ["images/Card/Plants/Torchwood.png", "images/Plants/Torchwood/0.gif", "images/Plants/Torchwood/Torchwood.gif", "images/Plants/PB00.gif", "images/Plants/PB01.gif", "images/Plants/PB10.gif", "images/Plants/PB11.gif", "images/Plants/Torchwood/SputteringFire.gif"],
        AudioArr: ["firepea", "ignite", "ignite2"],
        Tooltip: "通过火炬树桩的豌豆将变为火球",
        Produce: '火炬树桩可以把穿过他的豌豆变成火球，可以造成两倍伤害。<p>特点：<font color="#FF0000">让穿过他的火球造成两倍伤害。火球也会对附近僵尸造成溅射伤害</font><br>精英形态：在非传送带关卡每隔一段时间生产一个随机植物罐子</p>每个人都喜欢并敬重火炬树桩。他们喜欢他的诚实和坚贞的友谊，以及增强豌豆伤害的能力，他曾经还找制陶工去拜师学艺过',
        PrivateBirth: function(c) {
            var a = c.R,
                b = c.C;
            c.TorchR=oGd.$Torch[a + "_" + b];
			oGd.$Torch[a + "_" + b] = c.id;
            oS.HaveFog && oGd.GatherFog(a, b, 1, 1, 0)
        },
		ChangeCallback:function(c){
			c.PrivateDie(c);
			c.PrivateBirth(c);
		},
		getSlow:function(){},
		jinyinAct:function(a){
		oSym.addTask(3000, function(a) {
			a.SetVase(a)&&oSym.addTask(4000, arguments.callee,[a]);
        }, [a])
		},
		SetVase:function(e){
		let Id=e.id;
                if (!$P[Id]&&!oS.StaticCard) return 0;
                let d = $P[Id],
                    r = d.R,
                    c = d.C,
		 Plist=[oPeashooter,oSunFlower,oCherryBomb,oWallNut,oPotatoMine,oSnowPea,oChomper,oRepeater,oPuffShroom,oSunShroom,oFumeShroom,oGraveBuster,oHypnoShroom,oScaredyShroom,oIceShroom,oDoomShroom,oLilyPad,oSquash,oThreepeater,oTangleKelp,oJalapeno,oSpikeweed,oTallNut,oSeaShroom,oPlantern,oCactus,oBlover,oSplitPea,oStarfruit,oPumpkinHead,oFlowerPot,oCoffeeBean,oGarlic];
		PlayAudio("button1");
		oFlowerVase.prototype.SpecialBirth(r,c, 1, {
  "Type": "Plants",
  "Value": Plist[Math.floor(Math.random() *Plist.length)]
}, function(O) {
  O.AutoSummonBase = false;
});
		return 1
		},
        InitTrigger: function() {},
        PrivateDie: function(c) {
            var a = c.R,
                b = c.C;
            delete oGd.$Torch[a + "_" + b];
            oS.HaveFog && oGd.GatherFog(a, b, 1, 1, 1)
        }
    }),
    oWallNut = InheritO(CPlants, {
        EName: "oWallNut",
        CName: "坚果墙",
        width: 65,
        height: 73,
        beAttackedPointR: 45,
        SunNum: 75,
        HP: 4000,
        coolTime: 30,
        PicArr: ["images/Card/Plants/WallNut.png", "images/Plants/WallNut/0.gif", "images/Plants/WallNut/WallNut.gif", "images/Plants/WallNut/Wallnut_cracked1.gif", "images/Plants/WallNut/Wallnut_cracked2.gif"],
        Tooltip: "阻碍僵尸前进, 并保护你其他的植物,对僵尸有反伤",
        Produce: '坚果墙拥有足以让你用来保护其它植物的坚硬带刺外壳<br>精英形态：濒死时变成保龄球<p>韧性：<font color="FF0000">高</font></p>坚果墙：“人们想知道，经常被僵尸啃的感觉怎样？他们不知道，我有限的感官，只能让我感到一种麻麻的感觉，像是，令人放松的背部按摩。”',
        CanGrow: function(c, b, f) {
            var a = b + "_" + f,
                d = c[1],
                e = oS.ArP;
            return e ? oGd.$LF[b] == 1 ? f > 0 && f < e.ArC[1] && !(oGd.$Crater[a] || oGd.$Tombstones[a]==1 || d) : c[0] && !d : d && d.EName == "oWallNut" ? 1 : oGd.$LF[b] == 1 ? !(f < 1 || f > 9 || oGd.$Crater[a] || oGd.$Tombstones[a]==1 || d) : c[0] && !d
        },
        InitTrigger: function() {},
        HurtStatus: 0,
        getHurt: function(e, b, a) {
            var c = this,
                d = $(c.id).childNodes[1];
            !(b % 3) ? (c.HP -= a) < 1 ? (c.Die(),c.jinyin&&CustomSpecial(oNutBowling,c.R,c.C)) : c.HP < 1334 ? c.HurtStatus < 2 && (c.HurtStatus = 2, d.src = "images/Plants/WallNut/Wallnut_cracked2.gif") : c.HP < 2667 && c.HurtStatus < 1 && (c.HurtStatus = 1, d.src = "images/Plants/WallNut/Wallnut_cracked1.gif"): (c.Die(),c.jinyin&&CustomSpecial(oNutBowling,c.R,c.C));
            b!=3&&e.getHit1(e,12);
        }
    }),
    oNutBowling = InheritO(CPlants, {
        EName: "oNutBowling",
        CName: "坚果保龄球",
        width: 71,
        height: 71,
        beAttackedPointL: 10,
        beAttackedPointR: 61,
        SunNum: 400,
        HP: 4000,
        coolTime: 0,
        canEat: 0,
        Tooltip: "",
        PicArr: ["images/Card/Plants/WallNut.png", "images/Plants/WallNut/0.gif", "images/Plants/WallNut/WallNutRoll.gif"],
        AudioArr: ["bowling", "bowlingimpact", "bowlingimpact2"],
        Produce: "",
        CanAttack: 1,
        PKind:10,
		HitNum:0,
		getFreeze:function(){},
        InitTrigger: function() {},
        getHurt: function() {},
        CanGrow: function(d, e, f) {
            return true
        },
        NormalAttack: null,
        PrivateBirth: function(c) {
            var d = $(c.id);
            PlayAudio("bowling");
            (function(z, y, q, r, p, x, e, g, b) {
                var a = z.R,
                    l = z.C,
                    A, u, s, v = 0,
                    w, i, t = false;
                if (z.CanAttack && (A = oZ.getZ0(r, a)) && A.getCrushed(z)) {
                    u = A.id;
                    PlayAudio(["bowlingimpact", "bowlingimpact2"][Math.floor(Math.random() * 2)]);
					z.HitNum++>=2&&CustomZombie(oNutZombie,a,l,1);
					z.HitNum>=5&&CustomZombie(oWallNutZombie,a,l,1);
                    switch (A.Ornaments) {
                        case 0:
                            A.getHit0(A,1500);
                            break;
                        case 1:
                            A.getHit0(A, Math.min(A.OrnHP, 900), 0);
                            break;
                        default:
                            z.Ornaments==2 ? A.getHit2(A,1500) : A.CheckOrnHP(A, u, A.OrnHP, 400, A.PicArr, 0, 0, 0)
                    }
                    z.CanAttack = 0;
                    switch (a) {
                        case oS.R:
                            e = -1;
                            break;
                        case 1:
                            e = 1;
                            break;
                        default:
                            switch (e) {
                                case 1:
                                    e = -1;
                                    break;
                                case -1:
                                    e = 1;
                                    break;
                                default:
                                    e = Math.random() > 0.5 ? 1 : -1
                            }
                    }
                    oSym.addTask(1, arguments.callee, [z, y, z.AttackedLX + 20, z.AttackedRX + 20, z.pixelLeft + 20, x, e, g, b])
                } else {
                    switch (e) {
                        case 1:
                            z.pixelBottom + 2 > b && (e = -1);
                            break;
                        case -1:
                            z.pixelBottom - 2 < g && (e = 1);
                            break
                    }
                    q > y ? $P[z.id]&&z.Die() : (i = GetC(z.pixelRight += 2), z.AttackedLX = q += 2, z.AttackedRX = r += 2, w = GetR(z.pixelBottom += e * 2), SetStyle(x, {
                        left: (z.pixelLeft = p += 2) + "px",
                        top: (z.pixelTop += e * 2) + "px"
                    }), w != a && (z.R = w, t = true, !z.CanAttack && (z.CanAttack = 1)), i != l && (z.C = i, t = true), t && (oGd.del({
                        R: a,
                        C: l,
                        PKind: 10
                    }), oGd.add(z, w + "_" + i + "_10")), oSym.addTask(1, arguments.callee, [z, y, z.AttackedLX, z.AttackedRX, z.pixelLeft, x, e, g, b]))
                }
            })(c, oS.W, c.AttackedLX, c.AttackedRX, c.pixelLeft, d, 0, GetY1Y2(1)[0], 600)
        }
    }),
    oHugeNutBowling = InheritO(oNutBowling, {
        EName: "oHugeNutBowling",
        CName: "巨型坚果保龄球",
        width: 142,
        height: 142,
        beAttackedPointL: 5,
        beAttackedPointR: 137,
        HP: 8000,
        Stature: 1,
		PKind:11,
        PicArr: ["images/Card/Plants/HugeWallNut.png", "images/Plants/WallNut/2.gif", "images/Plants/WallNut/HugeWallNutRoll.gif"],
        PrivateBirth: function(a) {
            PlayAudio("bowling");
            (function(b, c, n, m, e, g) {
                var d = oZ.getArZ(n, m, e),
                    f = d.length,
                    k,
                    j,
                    l = b.R,
                    h = b.C;
                while (f--) {
                    (k = d[f]).getCrushed(b) && k.CrushDie()
                }
				if(oGd.$Ladder[l+"_"+h]){
					 delete oGd.$Ladder[l+"_"+h]
				}
                n > c ? $P[b.id]&&b.Die() : (j = GetC(b.pixelRight += 2), b.AttackedLX = n += 2, b.AttackedRX = m += 2, g.style.left = (b.pixelLeft += 2) + "px", j != h && (b.C = j, oGd.del({
                    R: l,
                    C: h,
                    PKind: 11
                }), oGd.add(b, l + "_" + j + "_11")),oSym.addTask(1, arguments.callee, [b, c, n, m, e, g]))
            })(a, oS.W, a.AttackedLX, a.AttackedRX, a.R, $(a.id))
        }
    }),
    oBoomNutBowling = InheritO(oNutBowling, {
        EName: "oBoomNutBowling",
        CName: "爆炸坚果",
		PKind:12,
        PicArr: ["images/Card/Plants/BoomWallNut.png", "images/Plants/WallNut/1.gif", "images/Plants/WallNut/BoomWallNutRoll.gif", "images/Plants/CherryBomb/Boom.gif"],
        AudioArr: ["cherrybomb", "bowling"],
        PrivateBirth: function(a) {
            PlayAudio("bowling");
            (function(s, q, b, c, m) {
                var v = s.R,
                    p = s.C,
                    t, l;
                if ((t = oZ.getZ0(c, v)) && t.getCrushed(s)) {
                    var j = v > 2 ? v - 1 : 1,
                        g = v < oS.R ? v + 1 : oS.R,
                        u = s.pixelLeft - 80,
                        r = s.pixelLeft + 160,
						P,
                        e,
                        k;
                    PlayAudio("cherrybomb");
					t.getHit0(t,2000,0);
                    do {
                        k = (e = oZ.getArZ(u, r, j)).length;
                        while (k--) {
                            e[k].ExplosionDie()
                        }
						for (i=p-1;i<=p+1;i++){
							if(oGd.$Ladder[j+"_"+i]) delete oGd.$Ladder[j+"_"+i];
						}
                    } while (j++ < g);
                    s.Die(1);
                    EditEle(m.childNodes[1], {
                        src: "images/Plants/CherryBomb/Boom.gif"
                    }, {
                        width: "213px",
                        height: "160px",
                        left: "-50px",
                        top: "-30px"
                    });
                    oSym.addTask(65, ClearChild, [m])
                } else {
                    b > q ? $P[s.id]&&s.Die() : (l = GetC(s.pixelRight += 2), s.AttackedLX = b += 2, s.AttackedRX = c += 2, SetStyle(m, {
                        left: (s.pixelLeft += 2) + "px"
                    }), l != p && (s.C = l, oGd.del({
                        R: v,
                        C: p,
                        PKind: 12
                    }), oGd.add(s, v + "_" + l + "_12")), oSym.addTask(1, arguments.callee, [s, q, s.AttackedLX, s.AttackedRX, m]))
                }
            })(a, oS.W, a.AttackedLX, a.AttackedRX, $(a.id))
        }
    }),
	oTallNut = InheritO(oWallNut, {
        EName: "oTallNut",
        CName: "高坚果",
        width: 83,
        height: 119,
        beAttackedPointR: 63,
        SunNum: 150,
        CustomStatus:0,
        HP: 8000,
        PicArr: ["images/Card/Plants/TallNut.png", "images/Plants/TallNut/0.gif", "images/Plants/TallNut/TallNut.gif", "images/Plants/TallNut/TallnutCracked1.gif", "images/Plants/TallNut/TallnutCracked2.gif"],
        Tooltip: "不会被跳过的坚实壁垒",
        Produce: '高坚果是重型壁垒植物，而且不会被跨过，能将碾压转化为2000伤害且限伤2000<p>韧性：<font color="#FF0000">非常高</font><br>精英形态：给本行的非防御植物替伤<br>特殊：<font color="#FF0000">不会被跨过或越过</font></p>人们想知道，坚果墙和高坚果是否在竞争。高坚果以男中音的声调大声笑了。“我们之间怎么会存在竞争关系？我们是哥们儿。你知道坚果墙为我做了什么吗……”高坚果的声音越来越小，他狡黠地笑着。',
        CanGrow: function(c, b, f) {
            var a = b + "_" + f,
                d = c[1],
                e = oS.ArP;
            return e ? oGd.$LF[b] == 1 ? f > 0 && f < e.ArC[1] && !(oGd.$Crater[a] || oGd.$Tombstones[a]==1 || d) : c[0] && !d : d && d.EName == "oTallNut" ? 1 : oGd.$LF[b] == 1 ? !(f < 1 || f > 9 || oGd.$Crater[a] || oGd.$Tombstones[a]==1 || d) : c[0] && !d
        },
        Stature: 1,
        jinyinAct:function(a){
oSym.addTask(0,function(a){
let B=a.EleBody;
		const c=(B.style.filter||"").replace(/brightness\([^)]+\)\s*/g,"").trim();
		const k=1/.75+.65;
		B.style.filter=`${c} brightness(${k})`.trim();
},[a]);
    for (let i = 1; i <= oS.C; i++) {
      var b = oGd.$[a.R + "_" + i + "_" + 1];
      $P[a.id]&& b && (b.getHurt == CPlants.prototype.getHurt && (b.getHurt = function(h, c, b) {
        var d = this,
          num,
          a = d.id;
        for (let i = oS.C; i >= 1; i--) {
          var e = oGd.$[d.R + "_" + i + "_" + 1];
          e && (e.EName == "oTallNut") &&e.jinyin&& !num && (e.getHurt(h, c, b), num = 1)
        };
	  },
	b.getHurt1=b.getHurt))
    }
    $P[a.id] && oSym.addTask(1, arguments.callee, [a]);
        },
	PrivateDie:function(a) {
    for (let i = 1; i <= oS.C; i++) {
      var b = oGd.$[a.R + "_" + i + "_" + 1];
      a.jinyin&&b&&(b.getHurt1==b.getHurt&&(b.getHurt = CPlants.prototype.getHurt))
    }
  },
        getHurt: function(e, b, a) {
            var c = this,
                d = $(c.id).childNodes[1];
			b % 3 &&(a=2000,$Z[e.id]&&e.getr(e,80));
             (c.HP -= Math.min(a,2000)) < 1 ? (c.Die()): 
                    c.HP < 2667 ? c.HurtStatus < 2 && (c.HurtStatus = 2, d.src = "images/Plants/TallNut/TallnutCracked2.gif") : 
                    c.HP < 5333 && c.HurtStatus < 1 && (c.HurtStatus = 1, d.src = "images/Plants/TallNut/TallnutCracked1.gif");          
        }
    }),
    oCherryBomb = InheritO(CPlants, {
        EName: "oCherryBomb",
        CName: "樱桃炸弹",
        width: 112,
        height: 81,
        beAttackedPointR: 92,
        SunNum: 150,
        coolTime: 50,
		getFreeze:function(){},
        PicArr: ["images/Card/Plants/CherryBomb.png", "images/Plants/CherryBomb/0.gif", "images/Plants/CherryBomb/CherryBomb.gif", "images/Plants/CherryBomb/Boom.gif" + $Random],
        AudioArr: ["cherrybomb"],
        Tooltip: "炸掉一定区域内的所有僵尸",
        Produce: '樱桃炸弹，能炸掉一定区域内所有僵尸。他们一种下就会立刻引爆。所以请把他们种在僵尸们的身边。<br>精英形态：爆炸后在场上随机位置产生额外的爆炸<br>伤害：<font color="#FF0000">巨大</font><br>范围：<font color="#FF0000">一个中等区域内的所有僵尸</font><br>使用方法：<font color="#FF0000">单独使用，立即爆炸</font></p>“我要‘爆’开了。”樱桃一号说。“不，我们是要‘炸’开了！”它哥哥樱桃二号说。经过激烈的商议之后，他们才统一“爆炸这个说法。”',
        InitTrigger: function() {},
        getHurt: function() {},
		jinyinAct:function(a){
		a.PrivateDie=function(a){
			var b;
			oSym.addTask(0,function(a,b,num,maxnum){
				CustomZombie(oZombie,Math.floor(Math.random()*oS.R+1),Math.round(Math.random()*4+5),1).PrivateBirth=function(b){
					SetHidden(b.Ele);
					oSym.addTask(0,function(b){
						oBackupDancer.prototype.Boom(b);
						b.DisappearDie()
					},[b]);
				};
				++num<maxnum&&oSym.addTask(0,arguments.callee,[a,b,num,maxnum]);
			},[a,b,0,Math.round(Math.random()*3+4)])
		 }
		},
        PrivateBirth: function(a) {
            oSym.addTask(63,
                function(b) {
                    var c = $P[b];
                    if (c) {
                        PlayAudio("cherrybomb");
                        var f = $(b),
                            j = c.R,
                            g = j > 2 ? j - 1 : 1,
                            e = j < oS.R ? j + 1 : oS.R,
                            l = c.pixelLeft - 80,
                            k = c.pixelLeft + 160,
							P,
                            d,
                            h;
                        do {
                            h = (d = oZ.getArZ(l, k, g)).length;
                            while (h--) {
                                d[h].getExplosion(1600)
                            }
						for (i=c.C-1;i<=c.C+1;i++){
							if(oGd.$Ladder[g+"_"+i]) delete oGd.$Ladder[g+"_"+i]; 
						}
                        } while (g++ < e);
                        c.Die(1);
                        EditEle(f.childNodes[1], {
                            src:oCherryBomb.prototype.PicArr[3]+ Math.random()
                        }, {
                            width: "213px",
                            height: "196px",
                            left: "-50px",
                            top: "-37px"
                        });
                        oSym.addTask(120, ClearChild, [f])
                    }
                },
                [a.id])
        }
    }),
	oPumpkinHead = InheritO(CPlants, {
        EName: "oPumpkinHead",
        CName: "南瓜头",
        width: 97,
        height: 67,
        beAttackedPointL: 15,
        beAttackedPointR: 82,
        SunNum: 150,
        PKind: 2,
        HP: 4000,
        coolTime: 30,
        zIndex: 1,
        PicArr: ["images/Card/Plants/PumpkinHead.png", "images/Plants/PumpkinHead/0.gif", "images/Plants/PumpkinHead/PumpkinHead.gif", "images/Plants/PumpkinHead/PumpkinHead1.gif", "images/Plants/PumpkinHead/PumpkinHead2.gif", "images/Plants/PumpkinHead/pumpkin_damage1.gif", "images/Plants/PumpkinHead/pumpkin_damage2.gif", "images/Plants/PumpkinHead/Pumpkin_back.gif"],
        Tooltip: "能保护种在里面的植物",
        Produce: '南瓜头，可以用他的外壳保护其他植物，死亡时掉落一张被自身保护的植物卡牌<br>精英形态：濒死爆炸<p>韧性：<font color="#FF0000">高</font><br>特点：<font color="#FF0000">可以种在其他植物上</font></p>南瓜头最近都没收到，关于他表哥刃菲尔德的消息。很明显，刃菲尔德是个大明星，是一种……叫什么运动来着……的体育明星？佩格跳跳球大师？南瓜头反正搞不懂是什么运动，他只想做好他自己的工作。',
        CanGrow: function(c, b, d) {
            var a = b + "_" + d;
            return c[2] ? 1 : oGd.$LF[b] == 1 ? !(d < 1 || d > 9 || oGd.$Crater[a] || oGd.$Tombstones[a]==1) : c[0]
        },
        GetDY: function(b, c, a) {
            return a[0] ? -12 : -5
        },
        HurtStatus: 0,
		NormalAttack:oCherryBomb.prototype.PrivateBirth,
        getHurt: function(e, c, b) {
            var d = this,
                f = d.id,
                a = $(f);
            switch (true) {
                case c && c < 3:
					d.getHurt=function(){};
                    !d.jinyin?d.Die():d.NormalAttack(d,0);
                    break;
                case (d.HP -= b) < 1:
					d.getHurt=function(){};
                    !d.jinyin?d.Die():d.NormalAttack(d,0);
                    break;
                case d.HP < 1334:
                    d.HurtStatus < 2 && (d.HurtStatus = 2, a.childNodes[1].src = "images/Plants/PumpkinHead/pumpkin_damage2.gif");
                    break;
                case d.HP < 2667:
                    d.HurtStatus < 1 && (d.HurtStatus = 1, a.childNodes[1].src = "images/Plants/PumpkinHead/pumpkin_damage1.gif", $(f + "2").src = "images/Plants/PumpkinHead/Pumpkin_back.gif")
            }
        },
        InitTrigger: function() {},
	    ChangeCallback:function(c){
			SetStyle($(c.id + "2"), {
				left:c.pixelLeft + "px",
				top: c.pixelTop + "px"
			})
		},
		jinyinAct:function(a){
			oSym.addTask(0,function(a){
let B=a.EleBody;
		const c=(B.style.filter||"").replace(/brightness\([^)]+\)\s*/g,"").trim();
		const k=1/.75+.65;
		B.style.filter=`${c} brightness(${k})`.trim();
},[a]);
		},
        BirthStyle: function(c, d, b, a) {
            b.childNodes[1].src = "images/Plants/PumpkinHead/PumpkinHead1.gif";
            EditEle(b, {
                    id: d
                },
                a, EDPZ);
            NewImg(d + "2", "images/Plants/PumpkinHead/PumpkinHead2.gif", "left:" + c.pixelLeft + "px;top:" + c.pixelTop + "px;z-index:" + (c.zIndex - 2), EDPZ)
        },
        PrivateDie: function(d) {
            ClearChild($(d.id + "2"));
			oGd.$[d.R+"_"+d.C+"_"+1]&& AppearCard(d.pixelLeft+20,d.pixelTop+40,window[oGd.$[d.R+"_"+d.C+"_"+1].EName],0,114514)
        }
    }),
    oJalapeno = InheritO(oCherryBomb, {
        EName: "oJalapeno",
        CName: "火爆辣椒",
        width: 68,
        height: 89,
        SunNum: 125,
        beAttackedPointR: 48,
        PicArr: ["images/Card/Plants/Jalapeno.png", "images/Plants/Jalapeno/0.gif", "images/Plants/Jalapeno/Jalapeno.gif", "images/Plants/Jalapeno/JalapenoAttack.gif"],
        AudioArr: ["jalapeno"],
        Tooltip: "消灭整行的敌人",
        Produce: '火爆辣椒可以摧毁一整条线上的敌人。<p>伤害：<font color="#FF0000">极高</font><br>范围：<font color="#FF0000">整条线上的僵尸</font><br>用法：<font color="#FF0000">单独使用，立即生效</font><br>在自身一列留下持续30秒的火焰，点燃经过的豌豆</p>“咕咕嘎嘎！”火爆辣椒说。他现在不会爆炸，还不到时候，不过快了，喔~，快了快了，快来了。他知道，他感受到了，他一生都是在等待这个时刻！',
		jinyinAct:function(){},
        PrivateDie: function(c) {
            var b = c.C;
		for (let i=1;i<=oS.R;i++){
			(!oGd.$[i + "_" + b + "_" + 1]||oGd.$[i + "_" + b + "_" + 1]&&(oGd.$[i + "_" + b + "_" + 1].EName!="oTorchwood"))&&(oGd.$Torch[i + "_" + b] = 1);
			oSym.addTask(3000,function(P){
				(!P||(P&&P.EName!="oTorchwood"))&&(oGd.$Torch[i + "_" + b] = 0);
			},[oGd.$[i + "_" + b + "_" + 1]])
		}
        },
        PrivateBirth: function(a) {
            oSym.addTask(72,
                function(j) {
                    var h = $P[j];
                    if (h) {
                        PlayAudio("jalapeno");
                        var b = $(j),
                            f = h.R,
                            c = oZ.getArZ(100, oS.W, f),
                            e = c.length,
                            g = oGd.$Ice[f],
							P,
                            d = oGd.$Crater;
                        while (e--) {
                            c[e].getExplosion(1600)
                        }
						for (i=1;i<=oS.C;i++){
                           if(oGd.$Ladder[f+"_"+i]) delete oGd.$Ladder[f+"_"+i];
						}
                        h.Die(1);
                        EditEle(b.childNodes[1], {
                            src: "images/Plants/Jalapeno/JalapenoAttack.gif"
                        }, {
                            width: "755px",
                            height: "131px",
                            left: 120 - h.pixelLeft + "px",
                            top: "-42px"
                        });
                        oSym.addTask(135, ClearChild, [b]);
                        ClearChild($("dIceCar" + f));
                        if (g) {
                            for (e = g[1]; e < 11; e++) {
                                delete d[f + "_" + e]
                            }
                        }
                    }
                },
                [a.id])
        }
    }),
    oSpikeweed = InheritO(CPlants, {
        EName: "oSpikeweed",
        CName: "地刺",
        width: 85,
        height: 35,
        beAttackedPointL: 10,
        beAttackedPointR: 75,
        SunNum: 100,
        Stature: -1,
        canEat: 0,
		AttTime:-40,
        PicArr: ["images/Card/Plants/Spikeweed.png", "images/Plants/Spikeweed/0.gif", "images/Plants/Spikeweed/Spikeweed.gif", "images/Plants/Spikeweed/jinyinSpikeweed.gif"],
        Attack: 20,
		plusrange:0,
		rpx:15,
        ArZ: {},
        Tooltip: "扎破轮胎, 也能伤害走在上面的僵尸",
        Produce: '地刺可以扎破轮胎，并对踩到他的僵尸造成伤害，有概率击退僵尸<p>伤害：<font color="#FF0000">普通</font><br>精英形态：攻击时不断横向生长并增加攻击距离，最多生长至前后各一格<br>范围：<font color="#FF0000">所有踩到他的僵尸</font><br>特点：<font color="#FF0000">不会被僵尸吃掉</font></p>地刺痴迷冰球，他买了包厢的季票。他一直关注着他喜欢的球员，他也始终如一的在赛后清理冰球场。但只有一个问题：他害怕冰球。',
        CanGrow: function(c, b, e) {
            var a = b + "_" + e,
                d = oS.ArP;
            return d ? e > 0 && e < d.ArC[1] && oGd.$LF[b] == 1 && !(c[1]&&(c[1].EName!=this.EName||c[1].jinyin) || c[0]) : !(e < 1 || e > 9 || oGd.$LF[b] - 1 || c[1]&&(c[1].EName!=this.EName||c[1].jinyin) || c[0] || oGd.$Crater[a] || oGd.$Tombstones[a]==1)
        },
        getHurt: function(d, b, a) {
            var c = this;
            switch (b) {
                case 2:
                    d.flatTire();
                    c.Die();
                    break;
                case 1:
                    d.getHit2(d, 20, 0);
                    c.Die();
                    break;
                default:
                    (c.HP -= a) < 1 && c.Die()
            }
        },
		jinyinAct:function(a){
			a.NormalGif=3;
			$(a.id).childNodes[1].src=a.PicArr[a.NormalGif]
		},
  NormalAttack: function() {
	  var a=this;
    var Left = parseInt($(a.id).style.left);
    a.jinyin&&a.plusrange < 80 && (a.plusrange += 4,
      a.width += 8,
      EditEle($(a.id).childNodes[1], {}, {
        width: (a.width) + "px",
        height: (a.height) + "px"
      }),a.AttackedLX-=4,a.AttackedRX+=4,$(a.id).style.left = (Left - 4) + "px");
		var d=oZ.getArZ(a.AttackedLX,a.AttackedRX,a.R),
			b=d.length;
	    var num=Math.random()*100>15?false:true;
	while(b--){
		var c = d[b];
		num&&c.getr(c,a.rpx);
		c.getHit2(c,a.Attack,0);
	}
  },
        GetDY: function(b, c, a) {
            return -2
        },
        getTriggerRange: function(a, b, c) {
            return [
                [this.AttackedLX-80, this.AttackedRX+80, 0]
            ]
        },
        AttackCheck2: function(a) {
            return a.Altitude == 1 && a.beAttacked
        }
    }),
	oSpikerockShadow= InheritO(oSpikeweed, {
	EName: "oSpikeweed1",
	CName: "地刺幻影",
	HP:100,
	PKind:5,
	AttTime:-50,
	LiveTime:2000,
	jinyinAct:function(){},
	getTriggerRange: function(a, b, c) {
        return [
            [100, oS.W, 0]
        ]
    },
	Tooltip: "能伤害走在上面的僵尸",
	Produce: '只是一个没有灵魂的替身<p>伤害：<font color="#FF0000">普通</font><br>范围：<font color="#FF0000">所有踩到他的僵尸</font><br>特点：<font color="#FF0000">不会被僵尸吃掉</font></p>由地刺王召唤',
	PrivateBirth:function(a){
	var leftnum;
	a.PKind=Math.random()*1+2;
	$(a.id).style.opacity=0.25;
	(function(b, c, k, j, e, g) {
	  if(!$P[a.id])return;
      k > c && (leftnum = 1), k < 100 && (leftnum = 0);
      if (!leftnum) {
        b.pixelRight += 1,b.AttackedLX = k += 1, b.AttackedRX = j += 1, g.style.left = (b.pixelLeft += 1) + "px"
      } else {
        b.pixelRight -= 1,b.AttackedLX = k -= 1, b.AttackedRX = j -= 1, g.style.left = (b.pixelLeft -= 1) + "px"
      }
      oSym.addTask(1, arguments.callee, [b, c, k, j, e, g])
    })(a, oS.W, a.AttackedLX, a.AttackedRX, a.R, $(a.id));
	oSym.addTask(a.LiveTime,function(a){
		a.NormalAttack=a.NormalAttack1;
		a.Attack*=5;
		a.EleBody.style.opacity = 0.5;
	},[a])
	},
	NormalAttack1: function(d) {
		var d=this;
		var a=oZ.getArZ(d.AttackedLX-40,d.AttackedRX+40,d.R),
			b=a.length;
	b&&CustomSpecial(oSpikerockShadow,d.R,d.C);//别问我为什么不用d.Die()，问就是会崩溃
	while(b--){
		var c = a[b];
		c&&((c.EName=="oZomboni"||c.EName=="oCatapultZombie")?c.flatTire():(c.flatTire(),c.getHit2(c,this.Attack, 0)))
	}
	},
	NormalAttack: function() {
		var d=this;
		var a=oZ.getArZ(this.AttackedLX,this.AttackedRX,this.R),
			b=a.length;
	while(b--){
		var c = a[b];
		c&&((c.EName=="oZomboni"||c.EName=="oCatapultZombie")?(c.flatTire(),$P[d.id]&&d.Die()):c.getHit2(c,Math.min(this.Attack,60), 0))
	}
	}
}),
    oSpikerock = InheritO(oSpikeweed, {
        EName: "oSpikerock",
        CName: "地刺王",
        width: 84,
        height: 43,
        beAttackedPointL: 10,
        beAttackedPointR: 74,
        SunNum: 125,
        coolTime: 50,
        PicArr: ["images/Card/Plants/Spikerock.png", "images/Plants/Spikerock/0.gif", "images/Plants/Spikerock/Spikerock.gif", "images/Plants/Spikerock/2.gif", "images/Plants/Spikerock/3.gif"],
        Attack: 30,
		rpx:20,
	PrivateDie:function(a){
		let P=oGd.$[a.R+"_"+a.C+"_"+5];
		P&&P.Die();
	},
		PrivateBirth:function(a){
			if(!$P[a.id])return;
			!oGd.$[a.R+"_"+a.C+"_"+5]&&CustomSpecial(oSpikerockShadow,a.R,a.C);
			oSym.addTask(3500,arguments.callee,[a])
		},
		jinyinAct:function(){},
		HP:450,
        Tooltip: "能扎破多个轮胎, 并伤害经过上面的僵尸<br>(需要地刺)",
        Produce: '地刺王可以扎破多个轮胎，并对踩到他的僵尸造成伤害，有概率在僵尸身上留下一根造成持续伤害的刺，出场时本格召唤地刺幻影<p><font color="#FF0000">必须种植在地刺上</font></p>地刺王刚刚从欧洲旅行回来。他玩的很高兴，也认识了很多有趣的人。这些都真的拓展了他的视野——他从来不知道，他们建造了这么大的博物馆，有这么多的画作。这对他来说太惊奇了。',
        CanGrow: function(b, a, d) {
            var c = b[1];
            return c && c.EName == "oSpikeweed"
        },
		SpecialChance:15,
	NormalAttack: function() {
	  var a=this;
		var d=oZ.getArZ(a.AttackedLX,a.AttackedRX,a.R),
			b=d.length;
	    var SpecialAttack=Math.random()*100>a.SpecialChance?false:true,num=Math.random()*100>15?false:true,c;
	while(b--){
		c = d[b];
		num&&c.getr(c,a.rpx);
		SpecialAttack&&c.getWeed(c,1500);
		c.getHit2(c,a.Attack);
	}
  },
        GetDY: function(b, c, a) {
            return 0
        },
        getHurt: function(f, c, b) {
            var e = this,
                d, a = $(e.id).childNodes[1];
            switch (c) {
                case 2:
                    f.flatTire();
                    break;
                case 1:
                    f.getHit2(f, e.Attack, 0)
            }
            switch (true) {
                case ((d = e.HP -= b) < 1):
                    e.Die();
                    break;
                case d < 101:
                    a.src = "images/Plants/Spikerock/3.gif";
                    break;
                case d < 201:
                    a.src = "images/Plants/Spikerock/2.gif"
            }
        }
    }),
    oGarlic = InheritO(CPlants, {
        EName: "oGarlic",
        CName: "大蒜",
        width: 60,
        height: 59,
        beAttackedPointR: 40,
        SunNum: 100,
        HP: 400,
        PicArr: ["images/Card/Plants/Garlic.png", "images/Plants/Garlic/0.gif", "images/Plants/Garlic/Garlic.gif", "images/Plants/Garlic/Garlic_body2.gif", "images/Plants/Garlic/Garlic_body3.gif"],
        Tooltip: "将僵尸赶到其它的横行",
        Produce: '大蒜可以让僵尸改变前进的路线。<p>范围：<font color="#FF0000">近距离接触</font><br>特点：<font color="#FF0000">有正常和翻转两种形态（可点击切换），正常形态同原版，翻转形态吸引上下两路僵尸来到本行</font></p>路线转向，这不仅仅是大蒜的专业，更是他的热情所在。他在布鲁塞尔大学里，获得了转向学的博士学位。他能把路线向量和反击阵列，讲上一整天。他甚至会把家里的东西，推到街上去。不知道为啥，他老婆还可以忍受这些。',
        CanGrow: function(c, b, f) {
            var a = b + "_" + f,
                d = c[1],
                e = oS.ArP;
            return e ? oGd.$LF[b] == 1 ? f > 0 && f < e.ArC[1] && !(oGd.$Crater[a] || oGd.$Tombstones[a]==1 || d) : c[0] && !d : d && d.EName == "oGarlic" ? 1 : oGd.$LF[b] == 1 ? !(f < 1 || f > 9 || oGd.$Crater[a] || oGd.$Tombstones[a]==1 || d) : c[0] && !d
        },
        InitTrigger: function() {},
        HurtStatus: 0,
		PrivateDie:function(a){
			ClearChild($("oAttack_" + a.id))
		},
	    ChangeCallback:function(c){
			SetStyle($("oAttack_" + c.id),{
				left:(c.AttackedLX-20)+"px",
				top:(c.pixelTop-20)+"px"
			})
		},
		PrivateBirth:function(a){
			var b=NewEle("oAttack_" + a.id,"div","left:"+(a.AttackedLX-20)+"px;top:"+(a.pixelTop-20)+"px;position:absolute;width:97px;height:87px;z-index:400",0,EDPZ);
			b.onclick=function(){
				a.changeZ=(a.changeZ?0:1);
				$(a.id).style.transform =(a.changeZ?'rotateX(180deg)':'rotateX(0deg)');
			};
		oSym.addTask(0, function(a) {
			var lastR=Math.max(1,a.R-1),h;
			do{
				if(lastR!=a.R){
				var Ch=oZ.getArZ(a.AttackedLX,a.AttackedRX+120,lastR),
				Zlength = Ch.length;
				while (Zlength--) {
                $P[a.id]&&(h = Ch[Zlength]).Altitude==1&&a.changeZ&&h.ChangeR({R: h.R,ar: [a.R]})
				  }
				}
			}while(lastR++<Math.min(oS.R,a.R+1));
			$P[a.id]&&oSym.addTask(100, arguments.callee, [a]);
		  },[a]);
		},
        getHurt: function(e, b, a) {
            var c = this,
                d = $(c.id).childNodes[1];
            !(b%3) ? (c.HP -=(a*0.2)) < 1 ? c.Die() : (!c.changeZ&&b!=3&&e.ChangeR({
                R: c.R
            }), c.HP < 134 ? c.HurtStatus < 2 && (c.HurtStatus = 2, d.src = "images/Plants/Garlic/Garlic_body3.gif") : c.HP < 267 && c.HurtStatus < 1 && (c.HurtStatus = 1, d.src = "images/Plants/Garlic/Garlic_body2.gif")): c.Die()
        }
    }),
    oSquash = InheritO(CPlants, {
        EName: "oSquash",
        CName: "窝瓜",
        width: 100,
        height: 226,
        beAttackedPointR: 67,
        SunNum: 100,
        coolTime: 30,
        PicArr: ["images/Card/Plants/Squash.png", "images/Plants/Squash/0.gif", "images/Plants/Squash/Squash.gif", "images/Plants/Squash/SquashAttack.gif", "images/Plants/Squash/SquashL.png", "images/Plants/Squash/SquashR.png"],
        AudioArr: ["squash_hmm", "gargantuar_thump"],
        Tooltip: "压扁接近的僵尸",
        Produce: '2<p>伤害：<font color="#FF0000">极高(1850)</font><br>精英形态：压扁一个僵尸直接生成魅惑的此僵尸的精英形态<br>范围：<font color="#FF0000">短，覆盖所有它压到的僵尸。</font><br>用法：<font color="#FF0000">单独使用</font></p>“我准备好了！”窝瓜大吼道，“干吧！！算我一份！没人比我厉害！我就是你要的人！来啊！等啥啊？要的就是这个！”',
        GetDY: function(b, c, a) {
            return a[0] ? -21 : -10
        },
        getHurt: function(d, b, a) {
            var c = this;
            b != 3 ? c.NormalAttack(c, d.id, d.ZX + d.Speed * 4 * (!d.WalkDirection ? -1 : 1) - 50) : (c.HP -= a) < 1 && c.Die()
        },
        getTriggerRange: function(a, b, c) {
            return [
                [b - 100, c + 160, 0]
            ]
        },
		jinyinAct:oPumpkinHead.prototype.jinyinAct,
        TriggerCheck: function(h, g, e) {
            var c = h.ZX,
                b = this.id,
                a = $(b).childNodes[1],
                f = h.isAttacking;
            h.beAttacked && h.Altitude > -1 && h.Altitude < 2 && (f || !f && c - this.AttackedRX < 142) && (PlayAudio("squash_hmm"), oT.$[this.R].splice(e, 1), a.src = c > this.AttackedRX ? "images/Plants/Squash/SquashR.png" : "images/Plants/Squash/SquashL.png", oSym.addTask(100,
                function(d, j, i) {
                    var k = $P[d];
                    k && k.NormalAttack(k, h.id, i)
                },
                [b, h.id, h.ZX + h.Speed * 4 * (!h.WalkDirection ? -1 : 1) - 50]))
        },
        NormalAttack: function(d, c, b) {
            var a = $(d.id),
                e = $Z[c];
            e && (b = e.ZX + e.Speed * 4 * (!e.WalkDirection ? -1 : 1) - 50);
            a.childNodes[1].src = "images/Plants/Squash/SquashAttack.gif" + $Random + Math.random();
            SetStyle(a, {
                left: b + "px"
            });
            d.Die(1);
            oSym.addTask(45,
                function(f, l, j) {
                    PlayAudio("gargantuar_thump");
                    var g = oZ.getArZ(l, l + 100, j),
                        h = g.length,
                        k;
                    while (h--) {
						((k = g[h]).OrnHP+k.HP-k.BreakPoint)<=1850&&k.Altitude > -1 && k.PZ && k.Altitude < 3 &&d.jinyin&&(CustomZombie(window[k.EName],j,0,1).jinyinnum=100);
                        k.Altitude > -1 && k.PZ && k.Altitude < 3 && k.getThump(1850);
                    }
                    oSym.addTask(185, ClearChild, [f])
                },
                [a, b, d.R])
        }
    }),
oChomper = InheritO(CPlants, {
  EName: "oChomper",
  CName: "大嘴花",
  width: 130,
  height: 114,
  beAttackedPointR: 70,
  SunNum: 150,
  HP: 500,
  DigestGif: 4,
  AttackGif: 3,
  jinyinGif: 5,
  jinyinAttackGif: 7,
  jinyinDigestGif: 6,
jinyinAttackGif2: 8, 
  PicArr: ["images/Card/Plants/Chomper.png", "images/Plants/Chomper/0.gif", "images/Plants/Chomper/Chomper.gif", "images/Plants/Chomper/ChomperAttack.gif" + $Random, "images/Plants/Chomper/ChomperDigest.gif", "images/Plants/Chomper/jinyinChomper.gif", "images/Plants/Chomper/jinyinChomperDigest.gif", "images/Plants/Chomper/jinyinAttack.gif" + $Random, "images/Plants/Chomper/jinyinAttack2.gif" + $Random],
  Tooltip: "能一口气吞下一只僵尸, 但处于咀嚼状态中十分脆弱",
  Produce: '大嘴花可以一口吞掉一整只僵尸，但是他们消化僵尸的时候很脆弱。<br>精英形态：读报大嘴花<br>破报前同普通大嘴花，报纸被打破后怒吼，对3×3的僵尸造成击退和300伤害，此后每次攻击对3×3的僵尸造成40伤害<br>伤害：<font color="#FF0000">巨大</font><br>范围：<font color="#FF0000">非常近</font><br>特点：<font color="#FF0000">消化时间很长（26s+吞吃僵尸总血量）</font><br>大嘴花几乎可以去“恐怖小店”，来表演它的绝技了，不过他的经纪人压榨了他太多的钱，所以他没去成。他曾经吃过一只读报僵尸，因为报纸太难吃所以把报纸留了下来',
  GetDX: function() {
    return -40
  },
  getShadow: function(a) {
    return "top:" + (a.height - 22) + "px"
  },
  getTriggerRange: function(a, b, c) {
    return [
      [this.pixelLeft, c + 120, 0]
    ]
  },
  TriggerCheck: function(a) {
    !this.FreeFreezeTime&&this.AttackCheck2(a) && (this.canTrigger = 0, this.NormalAttack(this.id, a.id))
  },
  jinyinAct: function(a) {
    a.HP *= 2;
    a.NormalGif = a.jinyinGif;
    a.DigestGif = a.jinyinDigestGif;
    a.AttackGif = a.jinyinAttackGif;
    $(a.id).childNodes[1].src = a.PicArr[a.NormalGif];
  },
  AttackCheck2: function(a) {
    return a.Altitude == 1 && a.beAttacked
  },
  getHurt: function(e, c, b) {
    var d = this,
      a = d.id;
    !(c % 3) ? (d.HP -= b) < 1 && d.Die(): (oSym.addTask(200, ClearChild, [NewImg(0, d.PicArr[1] ? d.PicArr[d.StaticGif] : d.PicArr[d.NormalGif],
      "left:" + (d.AttackedLX - 25) + "px;top:" + (d.pixelTop + 60) + "px;height:15px;width:" + (d.width) + "px;z-index:" + d.zIndex, EDPZ)]), PlayAudio("chomp"), d.Die());
    d.jinyin && $P[a] && (d.HP <= 700) && (d.BreakPaper(d, a),d.getHurt=CPlants.prototype.getHurt);
  },
  BreakPaper: function(a, c) {
    PlayAudio("newspaper_rarrgh2");
    var j = $P[c];
	$(c).childNodes[1].src = "images/Plants/Chomper/jinyinAttack2.gif"+$Random+Math.random();
	oSym.addTask(1,function(t,c){
	if(!j)return;
	var R = Math.max(j.R - 1, 1);
    do {
      var Z = oZ.getArZ(j.AttackedLX, Math.min(j.AttackedRX + 160,oS.W),R);
      var zl = Z.length;
      while (zl--) {
        Z[zl].Altitude == 1 && j && (Z[zl].getHit0(Z[zl], 15, 0), Z[zl].getr(Z[zl],5));
      }
    } while (R++ < Math.min(j.R + 1, oS.R));
	--t?oSym.addTask(1,arguments.callee,[t,c]):(j.canTrigger=1,$(c).childNodes[1].src = j.PicArr[j.NormalGif],
	j.getTriggerR=oGatlingPea.prototype.getTriggerR,
	j.oTrigger&&oT.delP(j),
	j&&j.InitTrigger(j,c,j.R,j.C,j.AttackedLX,j.AttackedRX))//重置索敌
	},[20,c]);
    j && (j.DigestGif = 4,
      j.AttackGif = j.jinyinAttackGif2,
      j.NormalGif = 2);
    j && (a.NormalAttack = function(a) {
      $P[a] && ($(a).childNodes[1].src = $P[a].PicArr[$P[a].AttackGif] + Math.random());
      oSym.addTask(30,
        function(c) {
          $P[c] && oSym.addTask(12,
            function(e) {
              var g = $P[e];
              g && (oSym.addTask(12,
                function(i) {
                  var j = $P[i];
                  var R = Math.max(j.R - 1, 1);
                  do {
                    var Z = oZ.getArZ(j.AttackedLX, Math.min(j.AttackedRX + 160,oS.W), R);
                    var zl = Z.length;
                    while (zl--) {
                      Z[zl].Altitude == 1 && j && Z[zl].getHit0(Z[zl], 40, 0)
                    }
                  } while (R++ < Math.min(j.R + 1, oS.R))
                  j && (j.canTrigger = 1, $(i).childNodes[1].src = j.PicArr[j.NormalGif])
                },
                [e]))
            },
            [c])
        },
        [a])
    })
  },
  NormalAttack: function(a, b) {
    $P[a] && (PlayAudio("chomper"),$(a).childNodes[1].src = $P[a].PicArr[$P[a].AttackGif] + Math.random());
    oSym.addTask(70,
      function(c, d) {
        $P[c] && oSym.addTask(18,
          function(e, f) {
            var g = $P[e],
              h;
            g && ((h = $Z[f]) && h.beAttacked && h.PZ ? $(e).childNodes[1].src = h.getRaven(e) ? (oSym.addTask(2600 + Math.min(h.HP + h.OrnHP, 1800),
              function(i) {
                var j = $P[i];
                j && !j.nopaper && (j.canTrigger = 1, $(i).childNodes[1].src = j.PicArr[j.NormalGif])
              },
              [e]), g.PicArr[g.DigestGif]) : (g.canTrigger = 1, g.PicArr[g.NormalGif]) : oSym.addTask(18,
              function(i) {
                var j = $P[i];
                j && (j.canTrigger = 1, $(i).childNodes[1].src = j.PicArr[j.NormalGif])
              },
              [e]))
          },
          [c, d])
      },
      [a, b])
  }
}),
    oFumeShroom = InheritO(CPlants, {
        EName: "oFumeShroom",
        CName: "大喷菇",
        width: 100,
        height: 88,
        beAttackedPointR: 80,
        SunNum: 125,
        BookHandBack: 2,
		Shroom:true,
		night:true,
        SleepGif: 3,
		Attack:25,
        PicArr: ["images/Card/Plants/FumeShroom.png", "images/Plants/FumeShroom/0.gif", "images/Plants/FumeShroom/FumeShroom.gif", "images/Plants/FumeShroom/FumeShroomSleep.gif", "images/Plants/FumeShroom/FumeShroomAttack.gif", "images/Plants/FumeShroom/FumeShroomBullet.gif"],
        AudioArr: ["fume"],
        Tooltip: "喷射可以穿过门板的气液",
        Produce: '大喷菇喷射可以穿过门板的气液<br>精英形态：伤害提高，且每次攻击能对上下两路僵尸造成溅射伤害<br>伤害：<font color="#FF0000">普通，可穿透铁丝网门</font><br>范围：<font color="#FF0000">臭气中的所有僵尸<br>白天睡觉</font><br>精英形态：伤害提高，且每次攻击能对上下两路僵尸造成溅射伤害</p>“大喷菇是非卖品！”小喷菇为自己的老大声援道，大喷菇很想找到“六二八事件”的始作俑者',
        GetDY: function(b, c, a) {
            return a[0] ? -18 : -10
        },
        GetDX: function() {
            return -45
        },
        BirthStyle: function(c, d, b, a) {
            oS.DKind && (c.canTrigger = 0, c.Sleep = 1, b.childNodes[1].src = c.PicArr[c.SleepGif]);
            EditEle(b, {
                    id: d
                },
                a, EDPZ)
        },
        PrivateBirth: function(b) {
            var a = b.id;
            NewEle(a + "_Bullet", "div", "position:absolute;visibility:hidden;width:343px;height:62px;left:" + b.AttackedRX + "px;top:" + (b.pixelTop + 5) + "px;background:url(images/Plants/FumeShroom/FumeShroomBullet.gif);z-index:" + (b.zIndex + 1), 0, EDPZ)
        },
		ChangeCallback:function(c){
			SetStyle($(c.id + "_Bullet"),{
				left:(c.AttackedRX)+"px",
				top:(c.pixelTop+5)+"px"
			})
		},
        PrivateDie: function(a) {
            ClearChild($(a.id + "_Bullet"))
        },
        getTriggerRange: function(a, b, c) {
            return [
                [b, Math.min(c + 450, oS.W), 0]
            ]
        },
		jinyinAct:function(a){
			a.Attack*=1.6;
			oPumpkinHead.prototype.jinyinAct(a);
		},
        NormalAttack: function() {
            PlayAudio("fume");
            var f = this,
                d = oZ.getArZ(f.AttackedLX, Math.min(f.AttackedRX + 450, oS.W), f.R),
                e = d.length,
                g,
                c = f.id,
				h,
                b = $(c),
				lastR=Math.max(1,f.R-1),
                a = c + "_Bullet";
            while (e--) {
			if(f.jinyin){
for (let i = Math.max(1, f.R - 1); i <= Math.min(f.R + 1, oS.R); i++) {
			oSym.addTask(50,ClearChild,[NewImg(0,"images/Plants/ShroomBulletHit.gif",
          "left:"+(g = d[e]).ZX+"px;width:104px;height:92px;top:" + (f.pixelTop + 20) + "px;z-index:" + (f.zIndex + 2),EDPZ)]);
				var jinyinHit=oZ.getArZ(g.ZX,g.AttackedRX,lastR),
				Zlength = jinyinHit.length;
				while (Zlength--) {
                (h = jinyinHit[Zlength]).Altitude < 2&&(i!=f.R)&& h.getHit1(h, 15)
				}
          }
			}
			(g = d[e]).Altitude < 2 && g.getHit1(g, f.Attack);
            }
            b.childNodes[1].src = "images/Plants/FumeShroom/FumeShroomAttack.gif";
            SetVisible($(a));
            ImgSpriter(a, c, [
                    ["0 0", 9, 1],
                    ["0 -62px", 9, 2],
                    ["0 -124px", 9, 3],
                    ["0 -186px", 9, 4],
                    ["0 -248px", 9, 5],
                    ["0 -310px", 9, 6],
                    ["0 -372px", 9, 7],
                    ["0 -434px", 9, -1]
                ], 0,
                function(i, j) {
                    var h = $(j);
                    $P[j] && (h.childNodes[1].src = "images/Plants/FumeShroom/FumeShroom.gif", SetHidden($(i)))
                })
        }
    }),
	oCoffeeBean = InheritO(CPlants, {
        EName: "oCoffeeBean",
        CName: "咖啡豆",
        width: 39,
        height: 97,
        beAttackedPointL: 10,
        beAttackedPointR: 29,
        SunNum: 100,
        PKind: 3,
		coolTime:15,
        canEat: 0,
        PicArr: ["images/Card/Plants/CoffeeBean.png", "images/Plants/CoffeeBean/0.gif", "images/Plants/CoffeeBean/CoffeeBean.gif", "images/Plants/CoffeeBean/CoffeeBeanEat.gif" + $Random],
        AudioArr: ["coffee", "wakeup"],
        Tooltip: "唤醒在白天里睡觉的蘑菇类植物",
        Produce: '咖啡豆，可以唤醒睡眠中的蘑菇们，并给本格植物回血<br>精英形态：暂无<p>使用方法：<font color="#FF0000">单独使用，立即生效</font><br>特点：<font color="#FF0000">可以种在其他植物上，用来唤醒蘑菇们</font></p>咖啡豆：“嘿，愉快的人啊！嘿，悲伤的人啊！是谁？嘿！你瞧见那个东西没？什么东西？哇！是被灌醉的小丑僵尸！”嗯，咖啡豆确定，这样可以让自己很兴奋。',
        InitTrigger: function() {},
        GetDBottom: function() {
            return 49
        },
        GetDY: function() {
            return -30
        },
        CanGrow: function(a, b) {
            return a[1]||a[3]||a[2]
        },
        BirthStyle: function(c, d, b, a) {
            b.childNodes[1].src = this.PicArr[3] + Math.random();
            EditEle(b, {
                    id: d
                },
                a, EDPZ)
        },
		plusHP:function(a){
			$(a.id).childNodes[1].src=a.PicArr[2];
			oSym.addTask(500,function(a){
				if(!$P[a.id])return;
				PlayAudio("coffee");
				for (i=1;i<=2;i++){
					var P=oGd.$[a.R+"_"+a.C+"_"+i];
					P&&(P.HP+=Math.min(P.MaxHP-P.HP,Math.max(200,P.MaxHP*0.1)))
				}
			oSym.addTask(500,arguments.callee,[a])
			},[a])
		},
        PrivateBirth: function(a) {
            SetHidden($(a.id).firstChild);
            PlayAudio("coffee");
            oSym.addTask(240,
                function(c,a) {
                    PlayAudio("wakeup");
                    var d = oGd.$[c],
                        b;
                    d&&d.Shroom&&d.Sleep&& (b = d.WakeUP, (!b ? ($(d.id).childNodes[1].src = d.PicArr[d.NormalGif], d.canTrigger = 1, d.Sleep = 0) : b(d)));
                    a.plusHP(a);
                },
                [a.R + "_" + a.C + "_1",a])
        }
    }),
oGloomShroom = InheritO(oFumeShroom, {
  EName: "oGloomShroom",
  CName: "曾哥",
  width: 88,
  height: 83,
  beAttackedPointR: 68,
  SunNum: 350,
  coolTime: 50,
  yuansu: 0,
  power: 0,
  IceAttack:45,
FireAttack:90,
jinyinAct:function(){},
getFreeze:function(){},
  PicArr: ["images/Card/Plants/GloomShroom.png", "images/Plants/GloomShroom/0.gif", "images/Plants/GloomShroom/GloomShroom.gif", "images/Plants/GloomShroom/GloomShroomSleep.gif", "images/Plants/GloomShroom/GloomShroomAttack.gif", "images/Plants/GloomShroom/GloomShroomBullet.gif"],
  AudioArr: ["kernelpult", "kernelpult2"],
  Tooltip: "围绕自身释放大量绵羊音<br>(需要大喷菇)",
  Produce: '它有两种形态，点击可切换（有冷却提示），两种形态有不同的效果<br>寒冰形态：对僵尸造成伤害和概率击退<br>火焰形态：伤害更高，有概率直接破甲(不会抵消减速)<br><font color="#FF0000">必须种植在大喷菇上</font><br>曾哥有一个爱打棒球的姐姐，据坊间传言她曾将出轨她的男友和小三活活打死，并像《植物大战僵尸：旅行》的job一样创建（其实是修改）了游戏，和她的“真命天子”培养感情…不知怎的，曾哥对这件事讳莫如深。另外向日葵似乎很害怕曾姐，尽管她们似乎从未见过面',
  CanGrow: function(b, a, d) {
    var c = b[1];
    return c && c.EName == "oFumeShroom"
  },
  BirthStyle: function(c, d, b, a) {
    oGd.$[c.R + "_" + c.C + "_1"] && oGd.$[c.R + "_" + c.C + "_1"].Sleep && (c.canTrigger = 0, c.Sleep = 1, b.childNodes[1].src = c.PicArr[3]);
    EditEle(b, {
      id: d
    }, a, EDPZ);
  },
  getSlow:function(){},
  getFreeze:function(){},
  ChangeCallback:function(c){
	SetStyle($(c.id + "_Bullet"),{
		left:(c.AttackedLX-60)+"px",
		top:(c.pixelTop-65)+"px"
	});
	ClearChild($("oAttack_" + c.id));
NewEle("oAttack_" + c.id, "div",
      "left:" + (c.AttackedLX - 20) + "px;top:" + (c.pixelTop - 10) +
      "px;position:absolute;width:97px;height:87px;z-index:150", 0, EDPZ);
},
  GetDX: CPlants.prototype.GetDX,
  PrivateBirth: function(b) {
    let a = b.id;
    NewEle(a + "_Bullet", "div", "position:absolute;visibility:hidden;width:210px;height:200px;left:" + (b.pixelLeft - 60) + "px;top:" + (b.pixelTop - 65) + "px;background:url(images/Plants/GloomShroom/GloomShroomBullet.gif);z-index:" + (b.zIndex + 1), 0, EDPZ);
    let B = NewEle("dskill", "div", "position:absolute;color:white;top:40px;left:10px;width:100px;font-size:16px;z-index:50", "", $(a));
    let A = "hp" + a;
    dskill.id = A;
    let C = $(A);
    oSym.addTask(0, function(C, B, b) {
      b.power < 20 ? B.innerHTML = (20 - b.power) : SetHidden(C)
      oSym.addTask(50, arguments.callee, [C, B, b])
    }, [C, B, b]);
    NewEle("oAttack_" + a, "div",
      "left:" + (b.AttackedLX - 20) + "px;top:" + (b.pixelTop - 10) +
      "px;position:absolute;width:97px;height:87px;z-index:150", 0, EDPZ);
    let Img = NewImg(a + "AKind0", "images/Plants/PB-10.gif", "left:20px;top:30px;visibility:visible;z-index:" + (b.zIndex + 2));
    $(a).appendChild(Img);
    let Img1 = NewImg(a + "AKind1", "images/Plants/PB10.gif", "left:40px;top:30px;visibility:hidden;z-index:" + (b.zIndex + 2));
    $(a).appendChild(Img1);
    oSym.addTask(100, function(b, a) {
      var g = $(a + "AKind" + (b.yuansu ? 0 : 1));
      $P[a] && b.power <= 20 && (b.power < 20 ? (b.power += 1) : (b.LoadingComplete(b),
        SetVisible(g), g.style.opacity = 0.5));
      $P[a] && oSym.addTask(100, arguments.callee, [b, a])
    }, [b, a])
  },
  LoadingComplete: function(a) {
    $("oAttack_" + a.id).onclick = function() {
      let bK = a.yuansu ? 0 : 1;
      a.power = 0;
      $(a.id + "AKind" + bK).style.opacity = 1;
      SetHidden($(a.id + "AKind" + a.yuansu));
      SetVisible($("hp" + a.id));
      a.yuansu = bK;
      $("oAttack_" + a.id).onclick = null
    }
  },
  PrivateDie: function(a) {
    ClearChild($(a.id + "_Bullet"));
    ClearChild($("oAttack_" + a.id));
  },
  getTriggerRange: function(c, d, e) {
    var f = GetX(this.C),
      b = this.MinX = f - 120,
      a = this.MaxX = f + 120;
    return [
      [b, a, 0]
    ]
  },
  getTriggerR: function(c) {
    var b = this.MinR = c > 2 ? c - 1 : 1,
      a = this.MaxR = c < oS.R ? Number(c) + 1 : c;
    return [b, a]
  },
  NormalAttack: function() {
    var k = this,
      g, f = k.MaxR,
      c = k.MinX,
      b = k.MaxX,
      e, h, a, j = k.id,
      d = $(j),
      l = j + "_Bullet",
      num = Math.random() * 100;
    for (g = k.MinR; g <= f; g++) {
      e = oZ.getArZ(c, b, g);
      for (h = e.length; h--;
        (a = e[h]).Altitude < 2 && (k.yuansu ? (num > 95 && (a.OrnHP = 0), a.getHit1(a, k.FireAttack)) : (a.getHit1(a,k.IceAttack),a.getSlow(a, a.id, 1000), num > 80 && a.getr(a, 15)))) {}
    }
    oSym.addTask(100,
      function(i) {
        PlayAudio(["kernelpult", "kernelpult2"][Math.floor(Math.random() * 2)]);
        --i && oSym.addTask(100, arguments.callee, [i])
      },
      [4]);
    d.childNodes[1].src = "images/Plants/GloomShroom/GloomShroomAttack.gif";
    SetVisible($(l));
    ImgSpriter(l, j, [
        ["0 0", 9, 1],
        ["0 -200px", 9, 2],
        ["0 -400px", 9, 3],
        ["0 -600px", 9, 4],
        ["0 -800px", 9, 5],
        ["0 -1000px", 9, 6],
        ["0 -1200px", 9, 7],
        ["0 -1400px", 9, 8],
        ["0 -1600px", 9, 9],
        ["0 -1800px", 9, 10],
        ["0 -2000px", 9, 11],
        ["0 -2200px", 9, -1]
      ], 0,
      function(m, n) {
        var i = $(n);
        $P[n] && (i.childNodes[1].src = "images/Plants/GloomShroom/GloomShroom.gif");
        SetHidden($(m))
      })
  }
}),
    oPuffShroom = InheritO(oFumeShroom, {
        EName: "oPuffShroom",
        CName: "小喷菇",
        width: 40,
        height: 66,
        beAttackedPointL: 15,
        beAttackedPointR: 25,
        SunNum: 0,
        Stature: -1,
        PicArr: ["images/Card/Plants/PuffShroom.png", "images/Plants/PuffShroom/0.gif", "images/Plants/PuffShroom/PuffShroom.gif", "images/Plants/PuffShroom/PuffShroomSleep.gif", "images/Plants/ShroomBullet.gif", "images/Plants/ShroomBulletHit.gif"],
        AudioArr: ["puff"],
        Tooltip: "向敌人发射短程孢子",
        Produce: '小喷菇是免费的，不过射程很近。<br>伤害：<font color="#FF0000">中等</font><br>范围：<font color="#FF0000">近<br>精英形态：<font color="#FF0000">攻击时发动两侧的小喷菇进行协同攻击</font><br>白天要睡觉</font></p>小喷菇认大喷菇为老大，他们喜欢一起去参加例如“搞钱了啦”之类的活动，经常找双发射手battle，当然这是在小喷菇发现僵尸前的事了',
        GetDX: CPlants.prototype.GetDX,
        getTriggerRange: function(a, b, c) {
            return [
                [b, Math.min(c + 250, oS.W), 0]
            ]
        },
	ChangeCallback:function(b){
		b.BulletEle=null;
		b.BulletEle=NewImg(0, "images/Plants/ShroomBullet.gif", "left:" + (a.AttackedLX - 46) + "px;top:" + (a.pixelTop + 40) + "px;visibility:hidden;z-index:" + (a.zIndex + 2))
	},
        PrivateBirth: function(a) {
            a.BulletEle = NewImg(0, "images/Plants/ShroomBullet.gif", "left:" + (a.AttackedLX - 46) + "px;top:" + (a.pixelTop + 40) + "px;visibility:hidden;z-index:" + (a.zIndex + 2))
        },
        PrivateDie: function(a) {
            a.BulletEle = null;
        },
        NormalAttack: function(A) {
            PlayAudio("puff");
            var b = this,
                c = "PSB" + Math.random(),
                a = b.AttackedLX;
			if(A!=true&&b.jinyin){
				oGd.$[b.R+"_"+(b.C-1)+"_"+1]&&oGd.$[b.R+"_"+(b.C-1)+"_"+1].EName==b.EName&&oGd.$[b.R+"_"+(b.C-1)+"_"+1].NormalAttack(true);
				oGd.$[b.R+"_"+(b.C+1)+"_"+1]&&oGd.$[b.R+"_"+(b.C+1)+"_"+1].EName==b.EName&&oGd.$[b.R+"_"+(b.C+1)+"_"+1].NormalAttack(true);
			};
            EditEle(b.BulletEle.cloneNode(false), {
                    id: c
                },
                0, EDPZ);
            oSym.addTask(15,
                function(e) {
                    var d = $(e);
                    d && SetVisible(d)
                },
                [c]);
            oSym.addTask(1,
                function(j, d, e, f, g) {
                    var i = GetC(e),
                        h = oZ.getZ0(e, f);
                    h && h.Altitude == 1 ? (h.getPea(h,20, 0), (SetStyle(d, {
                        left: g + 38 + "px",
                        width: "52px",
                        height: "46px"
                    })).src = "images/Plants/ShroomBulletHit.gif", oSym.addTask(10, ClearChild, [d])) : (e += 5) < oS.W ? (d.style.left = (g += 5) + "px", oSym.addTask(1, arguments.callee, [j, d, e, f, g])) : ClearChild(d)
                },
                [c, $(c), a, b.R, a - 46])
        }
    }),
    oScaredyShroom = InheritO(oFumeShroom, {
        EName: "oScaredyShroom",
        CName: "胆小菇",
        width: 57,
        height: 81,
        beAttackedPointR: 37,
        SunNum: 125,
        Cry: 0,
        ArZ: [],
        Attacking: 0,
		ChangeCallback:oPuffShroom.prototype.ChangeCallback,
        PicArr: ["images/Card/Plants/ScaredyShroom.png", "images/Plants/ScaredyShroom/0.gif", "images/Plants/ScaredyShroom/ScaredyShroom.gif", "images/Plants/ScaredyShroom/ScaredyShroomSleep.gif", "images/Plants/ScaredyShroom/ScaredyShroomCry.gif", "images/Plants/ShroomBullet.gif", "images/Plants/ShroomBulletHit.gif"],
        Tooltip: "它是远程射手，但敌人靠近时会蜷缩不动",
        Produce: '胆小菇在敌人接近后会躲起来。<br>伤害：<font color="#FF0000">普通</font><br>特点：<font color="#FF0000">敌人接近后就停止攻击，攻击间隔随攻击次数的增多而减少，不睡觉</font><br>精英形态：发射包括普通孢子、阳光（击中僵尸生成5阳光）、草皮卷（对僵尸造成80伤害并修补弹坑）、脑子（使僵尸逃跑）、铲子（对僵尸造成高伤）、奖杯（直接过关（iz无效））六种子弹<br>虽然曾哥令令令申申申申申不让胆小菇去见马戏团的精神病人，但经胆小菇软磨硬泡后还是同意了，尽管如此，曾哥还是给他塞了一大堆防身用品',
        GetDX: CPlants.prototype.GetDX,
        getTriggerRange: CPlants.prototype.getTriggerRange,
        getTriggerR: function(c) {
            var b = this.MinR = c > 2 ? c - 1 : 1,
                a = this.MaxR = c < oS.R ? Number(c) + 1 : c;
            return [b, a]
        },
        TriggerCheck: function(e, c) {
            var b = this,
                a = b.id;
            e.PZ && Math.abs(e.ZX - b.MX) < 121 && e.beAttacked ? (b.ArZ.push(e.id), !b.Cry && (b.Cry = 1, $(a).childNodes[1].src = "images/Plants/ScaredyShroom/ScaredyShroomCry.gif", b.CryCheck(a))) : (e.R == b.R && !b.Cry && !b.Attacking && e.Altitude > 0 && e.Altitude < 3 && b.NormalAttack())
        },
		Pea:0,
		night: false,
		BirthStyle:CPlants.prototype.BirthStyle,
        PrivateBirth: function(c) {
            var b = c.AttackedLX,
                a = b - 46;
            c.BulletClass = NewO({
                X: b,
                R: c.R,
                pixelLeft: a,
                F: oGd.MB2
            });
            c.BulletEle = NewImg(0, "images/Plants/ShroomBullet.gif", "left:" + a + "px;top:" + (c.pixelTop + 35) + "px;visibility:hidden;width:66px;height:32px;z-index:" + (c.zIndex + 2));
            c.MX = b + 9
        },
        PrivateDie: function(a) {
            a.BulletEle = null
        },
	PrivateHit: function(a, b, A, c, d) {
	A==0&&(b.getPea(b, 20, 0));
    A == 1 &&(oS.StaticCard&&!oS.CardKind&&(AppearSun(b.ZX, b.pixelTop + 120, 5,0)),b.getPea(b, 20, 0));
    A == 2 && (b.getPea(b, 80, 0), delete oGd.$Crater[c + "_" + d], ClearChild($(c + "_" + d + "_crater")));
    A == 3 &&(!b.WalkDirection&&(b.bedevil(b, 1)));
    A == 4 && (b.getThump(1000));
    A == 5 && (!oS.CardKind && oP.FlagToEnd(),b.getPea(b, 20, 0))
       },
    NormalAttack: function() {
    var c = this,
      num = c.jinyin?Math.random() * 10000:0,
      BulletImg,
      a = c.id,
      d = "SSB" + Math.random(),
      b = c.AttackedLX;
    if (num < 6000) {
      c.Pea = 0;
      BulletImg = "images/Plants/ShroomBullet.gif"
    } else if (num < 8200) {
      c.Pea = 1;
      BulletImg = "images/interface/Sun.gif"
    } else if (num < 9700) {
      c.Pea = 2;
      BulletImg = "images/interface/SodRollCap.png"
    } else if (num < 9800) {
      c.Pea = 3;
      BulletImg = "images/interface/brain.png"
    } else if (num < 9996) {
      c.Pea = 4;
      BulletImg = "images/interface/Shovel.png"
    } else {
      c.Pea = 5;
      BulletImg = "images/interface/trophy.png"
    }
    EditEle(c.BulletEle.cloneNode(false), {
        id: d,
        src: BulletImg
      },
      0, EDPZ);
    oSym.addTask(1,
      function(k, e, f, g, h, A) {
        var j = GetC(f),
          i = oZ.getZ0(f, g);
        i && i.Altitude == 1 ? (c.PrivateHit(c, i, A, j, g), (SetStyle(e, {
          left: h + 38 + "px",
          width: "52px",
          height: "46px"
        })).src = "images/Plants/ShroomBulletHit.gif", oSym.addTask(10, ClearChild, [e])) : (f += 5) < oS.W ? (e.style.left = (h += 5) + "px", oSym.addTask(1, arguments.callee, [k, e, f, g, h, A])) : ClearChild(e)
      },
      [d, $(d), b, c.R, b - 46, c.Pea]);
            c.Attacking = 1;
            oSym.addTask(10,
                function(g, e) {
                    var f = $(g);
                    f && SetVisible(f);
                    c.AttTime-=3;
                    oSym.addTask(130+Math.max(c.AttTime,-70),
                        function(h) {
                            var i = $P[h];
                            i && (i.Attacking = 0)
                        },
                        [e])
                },
                [d, a])
        },
        CryCheck: function(a) {
            oSym.addTask(140,
                function(b) {
                    var d = $P[b],
                        c,
                        f,
                        e;
                    if (d) {
                        c = (f = d.ArZ).length;
                        while (c--) {
                            (!(e = $Z[f[c]]) || !e.PZ || Math.abs(e.ZX - d.MX) > 120) && f.splice(c, 1)
                        }
                        f.length ? d.CryCheck(b) : (d.Cry = 0, $(b).childNodes[1].src = "images/Plants/ScaredyShroom/ScaredyShroom.gif")
                    }
                },
                [a])
        }
    }),
    oHypnoShroom = InheritO(oFumeShroom, {
        EName: "oHypnoShroom",
        CName: "魅惑菇",
        width: 71,
        height: 78,
        beAttackedPointL: 10,
        beAttackedPointR: 61,
        SunNum: 150,
        coolTime: 30,
        PicArr: ["images/Card/Plants/HypnoShroom.png", "images/Plants/HypnoShroom/0.gif", "images/Plants/HypnoShroom/HypnoShroom.gif", "images/Plants/HypnoShroom/HypnoShroomSleep.gif"],
        Tooltip: "让一只僵尸为你作战",
        num:0,
		ChangeCallBack:function(){},
		PrivateBirth:function(a){
			oSym.addTask(3000,function(a){
				$P[a.id]&&oP.SetTimeoutTomZombies1([oZombie]);
				$P[a.id]&&oSym.addTask(3000,arguments.callee,[a])
			},[a]);
		},
        Produce: '当僵尸吃下魅惑菇后，他将会掉转方向为你作战，每隔一段时间使场上的魅惑墓碑出僵尸<br>精英形态：使被其魅惑的僵尸发射豌豆，本体被啃咬次数越多，僵尸发射豌豆速度越快<p>使用方法：<font color="#FF0000">单独使用，接触生效</font><br>特点：<font color="#FF0000">让一只僵尸为你作战<br>白天睡觉</font></p>魅惑菇声称：“僵尸们是我们的朋友，他们被严重误解了，僵尸们在我们的生态环境里扮演着重要角色。我们可以也应当更努力地让他们学会用我们的方式来思考。”',
        InitTrigger: function() {},
        getHurt: function(d, b, a) {
            var c = this;
            switch (b) {
                case 3:
                    (c.HP -= a) < 1 && c.Die();
                    break;
                case 0:
                    c.num+=1;
                    !c.Sleep && (d.bedevil(d),
        c.jinyin&&(d.getr(d,-200),!d.BulletEle?(d.BulletEle = NewImg(0, "images/Plants/PB00.gif","left:" + (d.AttackedLX - 40) + "px;top:" + (d.pixelTop + 30) + "px;visibility:hidden;z-index:" + (d.zIndex + 2)), 
        d.PeaKind=d.PeaDire=0,d.NormalAttack=oPeashooter.prototype.NormalAttack, oSym.addTask(1, function(d) {
        d.NormalAttack(),
        $Z[d.id] && d.beAttacked ? oSym.addTask(140/c.num,arguments.callee, [d]): d.BulletEle = null;
          }, [d])):d.shootPeaSpeed*=0.5));
                    (c.HP -= 100) < 1 && c.Die();
                    break;
                default:
					!c.num&&d.bedevil(d);
                    c.Die()
            }
        }
    }),
    oIceShroom = InheritO(oFumeShroom, {
        EName: "oIceShroom",
        CName: "寒冰菇",
        width: 83,
        height: 75,
        beAttackedPointR: 63,
        SunNum: 100,
        coolTime: 50,
		getFreeze:function(){},
		getSlow:function(){},
        PicArr: ["images/Card/Plants/IceShroom.png", "images/Plants/IceShroom/0.gif", "images/Plants/IceShroom/IceShroom.gif", "images/Plants/IceShroom/IceShroomSleep.gif", "images/Plants/IceShroom/Snow.gif", "images/Plants/IceShroom/icetrap.gif"],
        AudioArr: ["frozen", "wakeup"],
        Tooltip: "暂时使画面里的所有敌人停止行动",
        Produce: '寒冰菇，能短暂的冻结屏幕上所有僵尸。<p>伤害：<font color="#FF0000">非常低，冻结僵尸</font><br>范围：<font color="#FF0000">屏幕上的所有僵尸</font><br>精英形态：自上而下散落大量冰豆<br>用法：<font color="#FF0000">单独使用，立即生效<br>白天睡觉</font></p>寒冰菇皱着眉头，倒不是因为它不高兴或不满意，只是因为，它觉得自己四秒钟的冻结时间还是太短了。',
        GetDX: CPlants.prototype.GetDX,
        GetDY: CPlants.prototype.GetDY,
        InitTrigger: function() {},
        PrivateDie: function(a) {
			a.jinyin&&(a.BulletEle=null);
		},
        PrivateBirth: function(a) {
            a.jinyin&&(a.BulletEle = NewImg(0,"images/Plants/PB-10.gif", "left:" + (a.AttackedLX - 40) + "px;top:0px;z-index:" + (a.zIndex + 2)));
            !oS.DKind ? (a.jinyin&&a.NormalAttack1(),a.NormalAttack(a.id), a.getHurt = function(d, c, b) {}) : a.getHurt = CPlants.prototype.getHurt;
        },
	NormalAttack1: function() {
		oSym.addTask(1,
		function(b,a) {
			var c=$P[a];
			c&&c.NormalAttack2();
			--b?oSym.addTask(1, arguments.callee, [b,a]):c&&c.Die()
		},
		[400,this.id])
	},
NormalAttack2: function() {
    var g = this,
      d = Math.random() * 780 + 100,
      b = 0,
      c = g.R,
      e = d + 30,
      a = function(j, i, h) {
        return (j && j.Altitude == 1 ? (j.getSnowPea(j, 20, i), ClearChild(h), false) : true)
      };
    (function(h) {
      oSym.addTask(1,
        function(j) {
          var i = $(j);
          i && SetVisible(i)
        },
        [h]);
      oSym.addTask(1,
        function(m, n, l, k, i, j) {
          j(oZ.getRangeLeftZ(m, n, l), 0, i) && ((k += 5) > 600 ? ClearChild(i) : (i.style.top = k + "px",
            i.style.left = m + "px", oSym.addTask(1, arguments.callee, [m, n, GetR(k + 15), k, i, j])))
        },
        [d, e, c, b, EditEle(g.BulletEle.cloneNode(false), {
            id: h
          },
          0, EDPZ), a])
    })("StarB" + Math.random());
  },
        WakeUP: function(a) {
            var b = a.id;
            a.Sleep = 0;
            $(b).childNodes[1].src = "images/Plants/IceShroom/IceShroom.gif";
            a.NormalAttack(b);
            a.jinyin&&a.NormalAttack1()
        },
        NormalAttack: function(a) {
            oSym.addTask(100,
                function(c) {
                    var f = $P[c];
                    if (f) {
                        PlayAudio("frozen");
                        var e, d, b = "Snow_" + Math.random();
                        for (d in $Z) {
                            (e = $Z[d]).ZX < 901 &&e.PZ&& (e.getHit2(e,100,0),e.getFreeze(e, d))
                        }
                        oSym.addTask(40,
                            function(g) {
                                ClearChild(g);
                                !f.jinyin&&f.Die()
                            },
                            [NewEle(b, "div", "position:absolute;left:0;top:0;width:900px;height:600px;z-index:10;filter:alpha(opacity=50);opacity:.5;background:#9CF url(images/Plants/IceShroom/Snow.gif) no-repeat scroll " + (f.pixelLeft - 197) + "px " + (f.pixelTop - 80) + "px", 0, EDPZ)]);
                    }
                },
                [a])
        }
    }),
    oSunShroom = InheritO(oFumeShroom, {
        EName: "oSunShroom",
        CName: "阳光菇",
        width: 59,
        height: 61,
        beAttackedPointL: 15,
        beAttackedPointR: 44,
        SunNum: 25,
        Stature: -1,
        Status: 0,
        PicArr: ["images/Card/Plants/SunShroom.png", "images/Plants/SunShroom/0.gif", "images/Plants/SunShroom/SunShroom2.gif", "images/Plants/SunShroom/SunShroomSleep.gif", "images/Plants/SunShroom/SunShroom.gif"],
        Tooltip: "开始提供少量的阳光, 一段时间后提供正常量的阳光",
        Produce: '阳光菇开始提供少量阳光，稍后提供正常数量阳光。<br>精英形态：过一段时间死亡并生成225阳光<p>生产阳光：<font color="#FF0000">开始低，之后正常<br>白天睡觉</font></p>阳光菇讨厌阳光。恨到当它内部产生点阳光时，就尽可能快的吐出来。它就是不能忍受这个。对它来说，阳光令人厌恶。',
        GetDX: CPlants.prototype.GetDX,
        GetDY: CPlants.prototype.GetDY,
        InitTrigger: function() {},
        PrivateDie: function(a) {},
        jinyinAct:function(a){
		   $(a.id).childNodes[1].src = "images/Plants/SunShroom/SunShroom.gif";
		   a.Status = 1;
           oSym.addTask(500,function(a){
           $P[a.id]&&(AppearSun(a.pixelLeft,a.pixelTop,225),a.Die())
         },[a])
        },
        PrivateBirth: function() {},
        BirthStyle: function(c, d, b, a) {
            oS.DKind ? (c.canTrigger = 0, c.Sleep = 1, b.childNodes[1].src = "images/Plants/SunShroom/SunShroomSleep.gif") : (oSym.addTask(600,
                function(h, g, f) {
                    var e = $P[h];
                    e && e.ProduceSun(e, g, f)
                },
                [d, GetX(c.C) - 40, GetY(c.R)]), oSym.addTask(12000,
                function(f) {
                    var e = $P[f];
                    e && (e.Sleep = 0, $(f).childNodes[1].src = "images/Plants/SunShroom/SunShroom.gif", e.Status = 1)
                },
                [d]));
            EditEle(b, {
                    id: d
                },
                a, EDPZ)
        },
        ProduceSun: function(a, c, b) {
            AppearSun(Math.floor(c + Math.random() * 41), b, !a.Status ? 15 : 30, 0),
                oSym.addTask(2400,
                    function(g, f, e) {
                        var d = $P[g];
                        d && d.ProduceSun(d, f, e)
                    },
                    [a.id, c, b])
        },
        WakeUP: function(a) {
            var b = a.id;
            a.ProduceSun(a, GetX(a.C) - 40, GetY(a.R));
            $(b).childNodes[1].src = "images/Plants/SunShroom/SunShroom2.gif";
            a.Sleep = 0;
            oSym.addTask(12000,
                function(d) {
                    var c = $P[d];
                    c && ($(d).childNodes[1].src = "images/Plants/SunShroom/SunShroom.gif", c.Status = 1)
                },
                [b])
        }
    }),
    oDoomShroom = InheritO(oFumeShroom, {
        EName: "oDoomShroom",
        CName: "毁灭菇",
        width: 102,
        height: 91,
        beAttackedPointR: 80,
        coolTime: 50,
        SunNum: 125,
        PicArr: ["images/Card/Plants/DoomShroom.png", "images/Plants/DoomShroom/0.gif", "images/Plants/DoomShroom/DoomShroom.gif", "images/Plants/DoomShroom/Sleep.gif", "images/Plants/DoomShroom/BeginBoom.gif", "images/Plants/DoomShroom/crater10.png", "images/Plants/DoomShroom/crater11.png", "images/Plants/DoomShroom/crater20.png", "images/Plants/DoomShroom/crater21.png", "images/Plants/DoomShroom/crater30.png", "images/Plants/DoomShroom/crater31.png", "images/Plants/DoomShroom/Boom.png"],
        Tooltip: "造成大规模的伤害, 但会在原地留下一个坑, 坑中无法种植物",
        Produce: '毁灭菇可以摧毁大范围的僵尸，并留下一个不能种植物的大弹坑，弹坑消失后产生二次爆炸<p>伤害：<font color="#FF0000">极高(2700)</font><br>范围：<font color="#FF0000">大范围内的所有僵尸</font><br>用法：<font color="#FF0000">单独使用，立即生效</font><br>特点：<font color="#FF0000">留下一个弹坑<br>白天睡觉</font></p>“我赐僵尸下地狱”',
        InitTrigger: function() {},
        AudioArr: ["doomshroom"],
		jinyinAct:function(){},
        BirthStyle: function(c, d, b, a) {
			EditEle(b, {
                    id: d
                },
                a, EDPZ);
            oS.DKind ? (c.Sleep = 1, b.childNodes[1].src = c.PicArr[c.SleepGif]) : c.WakeUP(c);
        },
        WakeUP: function(a) {
            var b = a.id;
            a.Sleep = 0;
            a.getHurt = function() {};
            $(b).childNodes[1].src = "images/Plants/DoomShroom/BeginBoom.gif";
			oSym.addTask(0,function(a){
            a.NormalAttack(a)
			},[a]);
        },
        NormalAttack: function(a) {
            oSym.addTask(a.CraterBoom?0:100,
                function(c) {
                    var d = $P[c.id],
                        q = c.id + "_Boom";
                    if (d) {
                        var g = $(c.id),
                            l = c.R,
                            h = l > 3 ? l - 2 : 1,
                            f = Math.min(oS.R, l + 2),
                            n = c.pixelLeft - 360,
                            m = c.pixelRight + 360,
                            e,
                            k,
                            b = GetC(c.AttackedLX),
                            o,
                            r = l + "_" + b,
                            j = oGd.$;
                        do {
                            k = (e = oZ.getArZ(n, m, h)).length;
                            while (k--) {
                                e[k].getExplosion(c.CraterBoom?1600:2700)
                            }		
						for (i=c.C-5;i<=c.C+5;i++){
							if(oGd.$Ladder[h+"_"+i]) delete oGd.$Ladder[h+"_"+i];
						}
                        } while (h++ < f);
                        PlayAudio("doomshroom");
                        (o = j[r + "_" + 0]) && o.Die();
                        (o = j[r + "_" + 2]) && o.Die();
						c.Die();
                        NewEle(q, "div", "position:absolute;overflow:hidden;z-index:" + (c.zIndex + 2) + ";width:283px;height:324px;left:" + (c.pixelLeft - 80) + "px;top:" + (c.pixelTop - 220) + "px;background:url(images/Plants/DoomShroom/Boom.png) no-repeat", 0, EDPZ);
                        oSym.addTask(20,
                            function(i) {
                                ClearChild(i)
                            },
                            [NewEle(q, "div", "position:absolute;z-index:20;width:900px;height:600px;left:0;top:0;background:#FFF;*filter:alpha(opacity=50);opacity:.5", 0, EDPZ)]);
                        ImgSpriter(q, c.id, [
                                ["0 0", 10, 1],
                                ["-283px 0", 10, 2],
                                ["-566px 0", 10, 3],
                                ["-849px 0", 10, 4],
                                ["-1132px 0", 10, 5],
                                ["-1415px 0", 10, 6],
                                ["-1698px 0", 10, 7],
                                ["-1981px 0", 10, 8],
                                ["-2264px 0", 10, 9],
                                ["-2547px 0", 10, -1]
                            ], 0,
                            function(i, p) {
                                ClearChild($(i));
                                !c.CraterBoom&&c.setCrater(r + "_crater", l, b, c.pixelLeft + 3, c.pixelTop + 50)
                            })
                    }
                },[a])
        },
        setCrater: function(f, b, d, e, c) {
            var a;
			oGd.$Crater[b+"_"+d] = 3;
			if(!$(f)){
            switch (oGd.$LF[b]) {
                case 1:
                    a = NewEle(f, "div", "position:absolute;z-index:" + (3 * b - 1) + ";overflow:hidden;background:url(images/Plants/DoomShroom/crater1" + oS.DKind + ".png) no-repeat;width:90px;height:61px;left:" + (e || (GetX(d) - 45)) + "px;top:" + (c || (GetY(b) - 30)) + "px", 0, EDPZ);
                    break;
                case 2:
                    a = NewEle(f, "div", "position:absolute;z-index:" + (3 * b - 1) + ";overflow:hidden;background:url(images/Plants/DoomShroom/crater2" + oS.DKind + ".png) no-repeat;width:85px;height:53px;left:" + (e || (GetX(d) - 42)) + "px;top:" + (c || (GetY(b) - 26)) + "px", 0, EDPZ);
                    break;
                default:
			}
            oSym.addTask(6000,
                function(g,b,d) {
                    var h = b + "_" + d;
                    g.style.backgroundPosition = "100% 0";
                    oGd.$Crater[h] = 2;
                    oSym.addTask(6000,
                        function(i, j,b,d) {
                            ClearChild(i);
							CustomSpecial(oDoomShroom,b,d).CraterBoom=true;
                            delete oGd.$Crater[j]
                        },
                        [g, h,b,d])
                },[a,b,d])
        }
		}
    }),
    oTangleKelp = InheritO(CPlants, {
        EName: "oTangleKelp",
        CName: "缠绕海草",
        width: 90,
        height: 72,
        beAttackedPointL: 15,
        beAttackedPointR: 80,
        coolTime: 30,
        SunNum: 25,
        BookHandBack: 4,
        GetDY: function(b, c, a) {
            return 5
        },
        NormalGif: 1,
        PicArr: ["images/Card/Plants/TangleKlep.png", "images/Plants/TangleKlep/0.gif", "images/Plants/TangleKlep/Float.gif", "images/Plants/TangleKlep/Grab.png", "images/interface/splash.png"],
        Tooltip: "可以将一定范围僵尸全部拉入水底的水生植物",
        Produce: '缠绕水草是一种可以把接近他的范围内僵尸拉进水中的水生植物。<br>精英形态：无限拉僵尸下水，但5秒后自动死亡<p>伤害：<font color="#FF0000">极高</font><br>用法：<font color="#FF0000">单独使用，接触后生效</font><br>特点：<font color="#FF0000">必须种在水中</font></p>“我是完全隐形的，”缠绕水草自己想，“我就藏在水面下，没人会看到我。”他的朋友告诉他，他们可以清楚地看到他。不过，缠绕水草似乎不想改变自己的看法。',
        CanGrow: function(c, b, d) {
            var a = b + "_" + d,
                ArP = oS.ArP;
            if (ArP) {
                return d > 0 && d < ArP.ArC[1] && oGd.$LF[b] == 2 && !c[0] && !(c[1]&&(c[1].EName!="oTangleKelp")&&c[1].jinyin) && !oGd.$Crater[a]
            } else {
                return !(oGd.$LF[b] != 2 || d < 1 || d > 9 || oGd.$Crater[a] || c[0] || (c[1]&&(c[1].EName!=this.EName||c[1].jinyin)))
            }
        },
        getShadow: function(a) {
            return "display:none"
        },
        getTriggerRange: function(a, b, c) {
            return [
                [b, c, 0]
            ]
        },
        BirthStyle: function(c, d, b, a) {
            b.childNodes[1].src = "images/Plants/TangleKlep/Float.gif";
            EditEle(b, {
                    id: d
                },
                a, EDPZ)
        },
		jinyinAct:function(a){
			$(a.id).style.opacity=0.5;
			oSym.addTask(500,function(a){
				$P[a.id]&&a.Die()
			},[a])
		},
        getHurt: function(d, b, a) {
            var c = this;
            b == 3 ? (c.HP -= a) < 1 && c.Die() : (c.canTrigger = 0, c.NormalAttack(c, d))
        },
		TarZ:false,
        TriggerCheck: function(b, a) {
            !this.FreeFreezeTime&&b.AttackedLX < GetX(9) && b.Altitude < 3 && b.beAttacked && (this.NormalAttack(this, b,this.TarZ))
        },
        NormalAttack: function(a, b,c) {
            a.getHurt = function() {};
			a.TarZ=true;
            b.getHurt = function() {};
            b.beAttacked = 0;
            b.isAttacking = 1;
            NewImg(0, "images/Plants/TangleKlep/Grab.png", "left:" + b.beAttackedPointL + "px;top:" + (b.height - 67) + "px", b.Ele);
            oSym.addTask(50,
                function(g, h) {
                    var e = g.id,
                        f = h.id,
                        d = e + "_splash",
                        c = f + "_splash";
                    NewEle(d, "div", "position:absolute;background:url(images/interface/splash.png);left:" + (g.pixelLeft - 4) + "px;top:" + (g.pixelTop - 16) + "px;width:97px;height:88px;over-flow:hidden", 0, EDPZ);
                    NewEle(c, "div", "position:absolute;background:url(images/interface/splash.png);left:" + (h.AttackedLX - 10) + "px;top:" + (h.pixelTop + h.height - 88) + "px;width:97px;height:88px;over-flow:hidden", 0, EDPZ);
                    ImgSpriter(d, e, [
                            ["0 0", 9, 1],
                            ["-97px 0", 9, 2],
                            ["-194px 0", 9, 3],
                            ["-291px 0", 9, 4],
                            ["-388px 0", 9, 5],
                            ["-485px 0", 9, 6],
                            ["-582px 0", 9, 7],
                            ["-679px 0", 9, -1]
                        ], 0,
                        function(i, j) {
                            ClearChild($(i))
                        });
                    ImgSpriter(c, f, [
                            ["0 0", 9, 1],
                            ["-97px 0", 9, 2],
                            ["-194px 0", 9, 3],
                            ["-291px 0", 9, 4],
                            ["-388px 0", 9, 5],
                            ["-485px 0", 9, 6],
                            ["-582px 0", 9, 7],
                            ["-679px 0", 9, -1]
                        ], 0,
                        function(i, j) {
                            ClearChild($(i));
                        });
                    h.DisappearDie();
					c&&!g.jinyin&&$P[g.id]&&g.Die()
                },
                [a, b])
        }
    }),
    oSeaShroom = InheritO(oPuffShroom, {
        EName: "oSeaShroom",
        CName: "海蘑菇",
        width: 48,
        height: 99,
        beAttackedPointL: 10,
        beAttackedPointR: 40,
        coolTime: 30,
        BookHandBack: 3,
        getTriggerRange: function(a, b, c) {
            return [
                [b, Math.min(c + 500, oS.W), 0]
            ]
        },
		WakeUP:function(d){
			$(d.id).childNodes[1].src = d.PicArr[d.NormalGif];
			d.canTrigger = 1;
			d.Sleep = 0;
			d.jinyin&&d.jinyinAct(d);
		},
		jinyinAct:function(a){
			if(!a.Sleep){
			oSeaShroom.prototype.coolTime>5&&(oSeaShroom.prototype.coolTime-=5);
			!a.Sleep&&AppearCard(a.pixelLeft,a.pixelTop,oPuffShroom,0,1500)
			}
		},
        PicArr: ["images/Card/Plants/SeaShroom.png", "images/Plants/SeaShroom/0.gif", "images/Plants/SeaShroom/SeaShroom.gif", "images/Plants/SeaShroom/SeaShroomSleep.gif", "images/Plants/ShroomBullet.gif", "images/Plants/ShroomBulletHit.gif"],
        CanGrow: function(c, b, d) {
            var a = b + "_" + d,
                ArP = oS.ArP;
            if (ArP) {
                return d > 0 && d < ArP.ArC[1] && oGd.$LF[b] == 2 && !c[0] && !(c[1]&&(c[1].EName!=this.EName||c[1].jinyin)) && !oGd.$Crater[a]
            } else {
                return !(d < 1 || d > 9 || oGd.$LF[b] - 2 || c[0] || (c[1]&&(c[1].EName!=this.EName||c[1].jinyin)) || oGd.$Crater[a])
            }
        },
        getShadow: function(a) {
            return "left:0:top:0;display:none"
        },
        Tooltip: "发射短距离孢子的水生植物",
        Produce: '海蘑菇，能够发射短程孢子的水生植物。<br>精英形态：种下若未睡觉则减少冷却，同时生成小喷菇卡牌，若被唤醒也可触发<br>射程：<font color="#FF0000">中<br>必须种在水上，白天睡觉</font><br>与活通透的小喷菇不同，她很自卑、很抑郁，对于生活中的任何事——包括日常起居，她找不到理由去做。为什么植物要打源源不断的僵尸？为什么自己只能待在泳池？为什么心念着海?……她把这些问题吞在肚子里<br><font color="green">或许，她可能心念的并不是大海吧</font>'//Sayori……ಠ_ಠ
    }),
    oPlantern = InheritO(CPlants, {
        EName: "oPlantern",
        CName: "灯笼草",
        width: 250,
        height: 237,
        beAttackedPointL: 105,
        beAttackedPointR: 145,
        coolTime: 30,
        BookHandBack: 2,
        SunNum: 75,
        PicArr: ["images/Card/Plants/Plantern.png", "images/Plants/Plantern/0.gif", "images/Plants/Plantern/Plantern.gif", "images/Plants/Plantern/light.gif"],
        Tooltip: "照亮一片区域, 让玩家可以看穿战场迷雾",
        Produce: '灯笼草，能照亮一片区域，让你看清战场迷雾<br>精英形态：提升周围植物攻速<p>范围：<font color="#FF0000">一片圆形区域</font><br>特点：<font color="#FF0000">使你看清战场迷雾</font></p>灯笼草拒绝科学，他只会埋头苦干。其他植物吃的是光，挤出的是氧气。灯笼草吃的是黑暗，挤出的却是光。对于他如何能产生光这件事，灯笼草持谨慎态度。“我不会说这是‘巫术’，我也不会使用‘黑暗力量’，我只是……我想我说得够多的了。”',
        PrivateBirth: function(c) {
            var a = c.R,
                b = c.C;
			PlayAudio("plantern");
            oGd.$Plantern[a + "_" + b] = c.id;
            NewImg("", "images/Plants/Plantern/light.gif", "filter:alpha(opacity="+(c.jinyin?"60":"30")+");opacity:.3"+";left:0;top:0;z-index:" + c.zIndex, $(c.id));
            oS.HaveFog && oGd.GatherFog(a, b, 4, 6, 0), oFlowerVase.prototype.FreshXRay(); // 刷新场地上花瓶 XRAY
        },
		ChangeCallBack:function(a){
			a.PrivateDie(a);
			a.jinyin&&a.jinyinAct(a);
			a.PrivateBirth(a)
		},
        jinyinAct:function(c){
        var a = c.R,
            b = c.C;
                for (let i=a-1;i<=a+1;i++){
                    for (let l=b-1;l<=b+1;l++){
					let P=oGd.$[i + "_" + l+"_1"];
                     P&&!P.Plan&&(P.AttTime>=-50)&&(P.Plan=true,P.AttTime-=50);
                    oSym.addTask(2000,function(f){
						var c;
						$P[f.id]&&((c=CustomSpecial(oPlantern,f.R,f.C)).jinyinAct(c),c.jinyin=1)
					},[c]);
                  }
                }
        },
        InitTrigger: function() {},
        PrivateDie: function(c) {
            var a = c.R,
                b = c.C;
            delete oGd.$Plantern[a + "_" + b];
        if(c.jinyin){
                for (let i=a-1;i<=a+1;i++){
                    for (let l=b-1;l<=b+1;l++){
					let P=oGd.$[i + "_" + l+"_1"];
                     P&&P.Plan&&(P.Plan=0,P.AttTime+=50);
                  }
                }
            }
            oS.HaveFog && oGd.GatherFog(a, b, 4, 6, 1), oFlowerVase.prototype.FreshXRay(); // 刷新场地上花瓶 XRAY
        },
        GetDY: function(b, c, a) {
            return a[0] ? 70 : 74
        },
        getShadow: function(a) {
            return "left:" + (a.width * 0.5 - 43) + "px;top:" + (a.height - 100) + "px"
        }
    }),
oCactus = InheritO(CPlants, {
        EName: "oCactus",
        CName: "仙人掌",
        width: 122,
        height: 157,
        SunNum: 200,
        beAttackedPointL: 10,
        beAttackedPointR: 80,
        AudioArr: ["plantgrow"],
        Status: 0,
        PicArr: (function() {
            return ["images/Card/Plants/Cactus.png", "images/Plants/Cactus/0.gif", "images/Plants/Cactus/Cactus.gif", "images/Plants/Cactus/Cactus2.gif", "images/Plants/Cactus/Attack.gif", "images/Plants/Cactus/Attack2.gif", "images/Plants/Cactus/Elongation.gif", "images/Plants/Cactus/Shorten.gif", "images/Plants/Cactus/Projectile" + ($User.Browser.IE6 ? 8 : 32) + ".png"]
        })(),
        Tooltip: "能发射刺穿气球的子弹",
        Produce: '仙人掌发射的穿刺弹可以用来打击地面和空中目标，能穿透几只僵尸，有概率连发<br>精英形态：子弹有概率击退<p>伤害：<font color="#FF0000">中等</font><br>范围：<font color="#FF0000">地面和空中</font></p>确实，仙人掌非常“刺儿”，但是她的刺下，隐藏藏着颗温柔的心，充满着爱和善良。她只是想拥抱别人，和被别人拥抱。大多数人都做不到这点，但是仙人掌她并不介意。她盯着一只铠甲鼠好一阵子了，这次好像真的可以抱抱了。',
        getShadow: function(a) {
            return "left:3px;top:132px"
        },
        PrivateBirth: function(a) {
            a.ES = a.Elongation
        },
        TriggerCheck: function(b, a) {
            this.AttackCheck2(b) && this.ES() && (this.canTrigger = 0, this.CheckLoop(b.id, a))
        },
        CheckLoop: function(b, c) {
            var a = this.id;
            !this.FreeFreezeTime&&this.NormalAttack(b);
            this.ES();
            this.Status == 0 && oSym.addTask(140+this.AttTime,
                function(e, f, h) {
                    var g;
                    (g = $P[e]) && g.ES() && g.AttackCheck1(f, h)
                },
                [a, b, c])
        },
   NormalAttack: function(a) {
      oSym.addTask(10,
        function(d, b) {
          var c = $P[d];
          c && c.NormalAttack1();
          --b&& oSym.addTask(15, arguments.callee, [d, b])
        },
        [this.id, Math.round(Math.random() * 1 + 1)])
    },
		AttackCheck2:function(c) {
	var b = c.Altitude;
	return b > 0
},
        CheckLoop2: function(b, c) {
            var a = this.id;
            !this.FreeFreezeTime&&this.NormalAttack(b);
            this.ES();
            this.Status && oSym.addTask(90,
                function(e, f, h) {
                    var g;
                    (g = $P[e]) && g.ES() && g.AttackCheck12(f, h)
                },
                [a, b, c])
        },
        AttackCheck1: function(g, f) {
            var b = this,
                c = b.oTrigger,
                a = $Z[g],
                h,
                e,
                k,
                j;
            if (a && a.PZ && (h = c[a.R])) {
                k = a.ZX;
                e = h.length;
                while (e--) {
                    j = h[e];
                    if (j[0] <= k && j[1] >= k && a.Altitude > 0) {
                        b.CheckLoop(g, j[2]);
                        return
                    }
                }
            }
            b.canTrigger = 1
        },
        AttackCheck12: function(a, c) {
            var b = this;
            b.CheckLoop(a, c)
        },
        Elongation: function() {
            var a = this,
                b = a.id;
            if (!oGd.$Balloon[a.R] > 0) {
                return true
            } else {
                PlayAudio("plantgrow");
                a.canTrigger = 0;
                a.Status = 1;
                $(b).childNodes[1].src = "images/Plants/Cactus/Elongation.gif";
                oSym.addTask(90,
                    function(e) {
                        var d = $P[e],
                            c;
                        if (d) {
                            d.NormalGif = 3;
                            $(e).childNodes[1].src = "images/Plants/Cactus/Cactus2.gif";
                            c = d.CheckLoop;
                            d.CheckLoop = d.CheckLoop2;
                            d.CheckLoop2 = c;
                            c = d.NormalAttack;
                            d.NormalAttack = d.NormalAttack2;
                            d.NormalAttack2 = c;
                            d.ES = d.Shorten;
                            d.canTrigger = 1
                        }
                    },
                    [b]);
                return false
            }
        },
        Shorten: function() {
            var a = this,
                b = a.id;
            if (oGd.$Balloon[a.R] > 0) {
                return true
            } else {
                a.canTrigger = 0;
                a.Status = 0;
                $(b).childNodes[1].src = "images/Plants/Cactus/Shorten.gif";
                oSym.addTask(90,
                    function(e) {
                        var d = $P[e],
                            c;
                        if (d) {
                            d.NormalGif = 2;
                            $(e).childNodes[1].src = "images/Plants/Cactus/Cactus.gif";
                            c = d.CheckLoop;
                            d.CheckLoop = d.CheckLoop2;
                            d.CheckLoop2 = c;
                            c = d.NormalAttack;
                            d.NormalAttack = d.NormalAttack2;
                            d.NormalAttack2 = c;
                            d.ES = d.Elongation;
                            d.canTrigger = 1
                        }
                    },
                    [b]);
                return false
            }
        },
	penetrateNum:40,
        NormalAttack1: function() {
            var b = this,
                c = "CB" + Math.random(),
                num=b.jinyin?Math.random()*100:0,
                a = b.id;
            $(a).childNodes[1].src = "images/Plants/Cactus/Attack.gif";
            oSym.addTask(40,
                function(e) {
                    var d = $(e);
                    d && (d.childNodes[1].src = "images/Plants/Cactus/Cactus.gif")
                },
                [a]);            
            NewImg(c, b.PicArr[8], "left:" + (b.AttackedRX + 25) + "px;top:" + (b.pixelTop + 103) + "px;visibility:hidden;filter:brightness("+(num>=92?0:1)+");z-index:" + (b.zIndex + 2), EDPZ);
            oSym.addTask(20,
                function(e) {
                    var d = $(e);
                    d && SetVisible(d)
                },
                [c]);
            oSym.addTask(1,
                function(g, i, d, k, h, l,Num) {
	       if(Num>b.penetrateNum) return ClearChild(i);
                    var j, f = GetC(k),
                        e = oZ["getZ" + d](k, h);
                e && e.Altitude == 1 &&(num>92&&e.getr(e,5),e[!(Num%20)?"getPea":"getHit0"](e,2,d),Num++),(k += (j = !d ? 5 : -5)) < oS.W && k > 100 ? (i.style.left = (l += j) + "px", oSym.addTask(1, arguments.callee, [g, i, d, k, h, l,Num])) : ClearChild(i);
                },
                [c, $(c), 0, b.AttackedLX, b.R, b.AttackedLX - 40,0])
        },
        NormalAttack2: function() {
  var b = this,
    c = "CB" + Math.random(),
    a = b.id;
  $(a).childNodes[1].src = "images/Plants/Cactus/Attack2.gif";
  oSym.addTask(50,
    function(e) {
      var d = $(e);
      d && (d.childNodes[1].src = "images/Plants/Cactus/Cactus2.gif")
    },
    [a]);
  NewImg(c, b.PicArr[8], "left:" + (b.AttackedRX + 125) + "px;top:" + (b.pixelTop + 33) + "px;visibility:hidden;z-index:" + (b.zIndex + 2), EDPZ);
  oSym.addTask(20,
    function(e) {
      var d = $(e);
      d && SetVisible(d)
    },
    [c]);
  oSym.addTask(1,
    function(g, i, d, k, h, l) {
      var j, f = GetC(k),
        e = oZ["getZ" + d](k, h);
      e && e.Altitude == 3 && (e.getHit0(e, 4, d), e.Drop()),(k += (j = !d ? 5 : -5)) < oS.W && k > 100 ? (i.style.left = (l += j) + "px", oSym.addTask(1, arguments.callee, [g, i, d, k, h, l])) : ClearChild(i)
    },
    [c, $(c), 0, b.AttackedLX, b.R, b.AttackedLX - 40])
}
    }),
    oBlover = InheritO(CPlants, {
        EName: "oBlover",
        CName: "三叶草",
        width: 118,
        beAttackedPointR: 98,
        height: 92,
        SunNum: 100,
        PicArr: ["images/Card/Plants/Blover.png", "images/Plants/Blover/0.gif", "images/Plants/Blover/Blover.gif"],
        Tooltip: "能吹走所有气球和迷雾",
        Produce: '三叶草，能吹走所有的气球僵尸，也可以把雾吹散，把僵尸吹退几格<br>使用方法：<font color="#FF0000">单独使用，立即生效</font><br>精英形态：<font color="#FF0000">对全屏僵尸生效一次磁力菇的效果</font><br>特点：<font color="#FF0000">吹走屏幕上所有的气球僵尸</font><br>当三叶草五岁生日的时候，他得到了一个闪亮的生日蛋糕。他许好愿，然后深吸一口气却只吹灭了60%的蜡烛。然而他没有放弃，小时候的那次失败促使他更加努力直到现在。',
        AudioArr: ['blover'],
		getHurt:function(){},
        InitTrigger: function() {},
        PrivateBirth: function(o) { // 种植后0.5秒开始吹风
            oSym.addTask(50, function(id) {
                PlayAudio('blover');
				$P[id].Dispel();
			oSym.addTask(1, function(id) {
                if(!$P[id])return;
				for (z in $Z) oBalloon = $Z[z],oBalloon&&oBalloon.PZ&&(oBalloon.EName!= 'oBalloonZombie')&&oBalloon.getr(oBalloon,2);
				oSym.addTask(1,arguments.callee,[id])
            }, [id]);
            }, [o.id]);
        },
        Dispel: function() { // 吹风
            var id = this.id,
                z, oBalloon;
			$(id).childNodes[1].style.top="-20px";
            $(id).childNodes[1].src = 'images/Plants/Blover/Blow.gif';
            for (z in $Z) oBalloon = $Z[z],this.jinyin&&oBalloon&&((oBalloon.EName == 'oDiggerZombie')&&oBalloon.PZ&&oBalloon.Stone_of_Sinan_Up(),(oBalloon.EName == 'oJackinTheBoxZombie')&&oBalloon.PZ&&(oBalloon.MagnetBox(oBalloon)),oBalloon.OrnHP=0,oBalloon.getHit0(oBalloon,0,0)), (oBalloon.EName == 'oBalloonZombie') && oBalloon.getDispelled(); //把气球吹跑
            if (oS.HaveFog) { // 如果场地上有雾，驱散
                oGd.MoveFogRight(); // 驱散雾
                oSym.addTask(2400 + 150, oGd.MoveFogLeft, []); // 24s后恢复
			}
            oSym.addTask(150, function(id) {
                var p = $P[id];
                p && p.Die();
            }, [id]);
        }
    }),
    oRepeater2 = InheritO(oRepeater, { // 编者注: 我觉得目前版本 jspvz 比较难受的一点就是子弹不是模块化的，导致要修改其属性就得完全重写一个，其实定义一个子弹的类会更方便，这里便不再过多解释
        EName: "oRepeater2",
        CName: "反向双发射手",
		PeaDire:1,
        PicArr: ["images/Card/Plants/Repeater2.png", "images/Plants/Repeater2/0.gif", "images/Plants/Repeater2/Repeater2.gif", "images/Plants/PB00.gif", "images/Plants/PeaBulletHit.gif"],
        NormalAttack1: function() {
            var a = this,
                b = "PB" + Math.random();
            EditEle(a.BulletEle.cloneNode(false), {
                    id: b
                },
                0, EDPZ);
            oSym.addTask(15,
                function(d) {
                    var c = $(d);
                    c && SetVisible(c)
                },
                [b]);
            oSym.addTask(1,
                function(f, j, h, c, n, i, m, k, o, g) {
                    var l, e = GetC(n),
                        d = oZ["getZ" + c](n, i);
                    m == 0 && g[i + "_" + e] && k != e && (PlayAudio("firepea"), m = 1, h = 40, k = e, j.src = "images/Plants/PB" + m + "0.gif");
                    d && d.Altitude == 1 ? (d[{
                        "-1": "getSnowPea",
                        0: "getPea",
                        1: "getFirePea"
                    } [m]](d, h, c), (SetStyle(j, {
                        left: o + 28 + "px",
                        width: "52px",
                        height: "46px"
                    })).src = "images/Plants/PeaBulletHit.gif", oSym.addTask(10, ClearChild, [j])) : (n += (l = !c ? 5 : -5)) < oS.W && n > 100 ? (j.style.left = (o += l) + "px", oSym.addTask(1, arguments.callee, [f, j, h, c, n, i, m, k, o, g])) : ClearChild(j)
                },
                [b, $(b), 20, a.PeaDire, a.AttackedLX + 30, a.R, 0, 0, a.AttackedRX, oGd.$Torch])
        },
        getTriggerRange: function(a, b, c) {
            return [
                [100, b + 25, 1]
            ]
        }
    }),
    oFlowerVase = InheritO(CPlants, {
        EName: "oFlowerVase",
        CName: "花瓶", // ID 中文名
        SunNum: 0,
        coolTime: 0, // 阳光 冷却时间
        canEat: 0,
        Stature: -1, // 是否可以被吃 身高
        HP: 10,
        width: 89,
        height: 95,
        beAttackedPointR: 53, // 血量 宽度 高度 判定点
        PotSize: 0,
        XRay: 0,
        CardTime: 1500, // 花瓶种类 是否透视 卡片冷却时间 
        Ele: null,
        ImgEle: null,
        EleBG: null,
        EleCard: null,
        EleClick: null, // 透视状态下背景Ele 透视状态下图片Ele
        VaseValue: null, // 花瓶本身数据，格式: { "Type": "Plants | Zombie | SunNum", "Value": oSunFlower | oZombie | 300, }
        AutoSetXRay: true,
        AutoJoker: true,
        AutoSummonBase: true,
        BasePlant: null, // 是否自动改变XRay 小丑是否自爆 是否自动生成底座（如在河里生成睡莲）底座植物
        AudioArr: ["VaseBreaking0", "VaseBreaking1", "VaseBreaking2", "VaseBreaking3"],
        PicArr: ["images/interface/Scary_Pot.png", "images/interface/Scary_Pot.png", "images/interface/Scary_Pot.png", "images/interface/Scary_Pot.png"],
        Tooltip: "开出一些奇奇怪怪的东西",
        Produce: "开出一些奇奇怪怪的东西<p>花瓶老哥或许就是",
        SetStyle: function(Kind) { // 设置花瓶皮肤
            var self = this,
                XRay = self.XRay; // 获取基本信息
            var PLeft = Kind * 80,
                PRight = PLeft + 80; // 计算裁剪
 
            self.PotSize = Kind; // 设置花盆类型
            SetStyle(self.ImgEle, { // 花盆本体的图片
                clip: "rect(101px, " + PRight + "px, 202px, " + PLeft + "px)",
                top: "-101px",
                left: (-80 * Kind) + "px"
            });
            SetStyle(self.EleBG, { // 花盆透视时的图层
                clip: "rect(0px, " + PRight + "px, 101px, " + PLeft + "px)",
                top: "0px",
                left: (-80 * Kind) + "px",
            });
 
            self.SetXRay(XRay); // 设置透视功能
        },
 
        SetXRay: function(TurnOn) { // 设置花瓶透视
            var self = this,
                XRay = !!TurnOn; // 获取基本信息
 
            self.XRay = XRay; // 设置 XRay
            SetAlpha(self.EleBG, XRay * 100, XRay * 1); // 显示透视图层
            SetAlpha(self.EleCard, XRay * 100, XRay * 1); // 显示预览图层
        },
 
        InitImage: function(Kind, XRay) { // 初始化图片
            var self = this,
                ID = self.id,
                Ele = self.Ele,
                ImgEle = self.ImgEle,
                EleBG = self.EleBG,
                EleCard = self.EleCard;
 
            if (!Ele) self.Ele = Ele = $(ID); // 初始化 Ele
            if (!ImgEle) self.ImgEle = ImgEle = Ele.childNodes[1]; // 初始化 ImgEle
            if (!EleBG) self.EleBG = EleBG = self.ImgEle.cloneNode(false), Ele.appendChild(EleBG); // 初始化 EleBG，克隆图片，并复制到自己的图片下
            if (!EleCard) self.EleCard = EleCard = NewEle("", "img", "", {}, Ele); // 初始化 EleCard 节点
            if (!XRay) XRay = self.XRay;
            if (!Kind) Kind = self.PotSize;
 
            var selfValue = self.VaseValue || {},
                VType = selfValue.Type || "Plants",
                VValue = selfValue.Value || (VType == "SunNum" ? 50 : (VType == "Plants" ? oPeashooter : oZombie)); // 获取该花瓶的内部玩意
            switch (VType) {
                case "Plants": // 植物类型
                    EleCard.style = "clip:rect(auto,auto,40px,auto);width:70px;height:80px;top:25px;left:5.5px;"; // 裁剪图片
                    EleCard.src = VValue.prototype.PicArr[VValue.prototype.CardGif]; // 显示植物卡槽
                    break;
 
                case "Zombie":
                    if ($User.Client.Mobile) { // 如果当前设备是移动端，为了移动端屏幕考虑，直接显示卡槽
                        EleCard.style = "clip:rect(auto,auto,40px,auto);width:70px;height:80px;top:25px;left:5.5px;"; // 裁剪图片
                        EleCard.src = VValue.prototype.PicArr[VValue.prototype.CardGif]; // 显示植物卡槽
                    } else {
                        var PT = VValue.prototype,
                            ZWidth = PT.beAttackedPointR - PT.beAttackedPointL,
                            ZHeight = PT.height - PT.GetDTop;
                        var MaxW = 60,
                            MaxH = 75,
                            K = MaxW / MaxH,
                            EK; // 横款最大值、 横款比值
                        var ELeft = 0,
                            ETop = 0,
                            LPoint = PT.beAttackedPointL; // 最终的相对位置
 
                        if (ZWidth > ZHeight) EK = ZWidth / MaxW, ZHeight /= EK, ZWidth = MaxW; // 等比缩放
                        else if (ZHeight > ZWidth) EK = ZHeight / MaxH, ZWidth /= EK, ZHeight = MaxH; // 等比缩放
 
                        ELeft = 20 / 2 + (-LPoint / EK) + (MaxW - ZWidth) / 2, ETop = 15 / 2 + (MaxH - ZHeight) / 2;
 
                        EleCard.style = "top:" + ETop + "px;left:" + ELeft + "px;width:" + (PT.width / EK) + "px;height:" + (PT.height / EK) + "px;"; // 确定位置
                        EleCard.src = VValue.prototype.PicArr[VValue.prototype.StaticGif]; // 显示僵尸站立图片
                    }
                    break;
 
                case "SunNum":
                    EleCard.style = "left:10px;top:12.5px;width:64px;height:64px;";
                    EleCard.src = "images/interface/Sun.gif";
                    break;
            }
 
            self.SetStyle(Kind), self.SetXRay(XRay); // 初始化显示
        },
 
        BirthStyle: function(self, Id, Ele, Style) {
            var Dom = Ele.childNodes[1]; // 获取植物实际图片
            Dom.src = self.PicArr[self.NormalGif], Dom.style.height = "202px"; // 设置实际宽高
            self.Ele = Ele, EditEle(Ele, {
                id: Id
            }, Style, EDPZ); // 修改
 
            self.InitImage(self.PotSize, self.XRay), self.FreshXRay(true); // 初始化图片等信息
        },
		PKind:4,
        PrivateBirth: function(self) {
            var Id = self.id,
                Ele = self.Ele; // 获取
            // 定义鼠标事件相关
            var ClickEle = self.EleClick = NewEle("dCheck_" + Id, "div", "left:" + Ele.style.left + ";top:" + Ele.style.top + ";position:absolute;width:80px;height:101px;background:#FFF;filter:alpha(opacity=0);opacity:0;z-index:150;cursor:pointer", {
                "onclick": function() {
                    self.Die();
                },
                "onmouseover": function() {
                    SetAlpha(Ele, 50, 0.5);
                },
                "onmouseout": function() {
                    SetAlpha(Ele, 100, 1);
                }
            }, EDAll);
			oGd.$Crater[self.R+"_"+self.C]=1;//原地生成隐形弹坑（不可种植物）
            self.ControlBase("Summon", "Auto"); // 生成底座
            self.VaseValue = self.VaseValue || {
                "Type": "SunNum",
                "Value": 50
            }; // 如果没有信息，默认创建一个 50 阳光的罐子
        },
        getHurt: function(a, b, c) {
            (b != 2) && (this.Die());
        }, // 受伤判定，目前是冰车不会破坏罐子，以后如果有巨人这里是需要修改的
        BoomDie: function() {
            this.Die(null, false);
        }, // 爆炸后，直接生成，不播放音效
        PrivateDie: function() {},
        InitTrigger: function() {}, // 特殊死亡
        Die: function(ImgSave, OnAudio) { // 是否保留图片 是否播放音效
            var self = this,
                ID = self.id; // 定义需要用到的变量
 
            self.oTrigger && oT.delP(self), self.HP = 0; // 删除触发器 清空血量
            delete $P[ID], delete oGd.$[self.R + "_" + self.C + "_" + self.PKind]; // 删除本格数据
            $P.length -= 1;
            !ImgSave && ClearChild(self.Ele); // 清除图片
 
            if (OnAudio != false) PlayAudio(self.AudioArr[Math.floor(Math.random() * self.AudioArr.length)]); // 随机播放音效
			oGd.$Crater[self.R+"_"+self.C]=0;//似了，清除坑洞
            self.ControlBase("Delete", "Auto"); // 删除底座
            ClearChild(self.EleClick), self.PlaceItem(); // 放置物品
        },
        PlaceItem: function() {
            var self = this,
                ID = self.id,
                Val = self.VaseValue,
                Type = Val.Type,
                Value = Val.Value; // 解包
 
            switch (Type) { // 根据内容生成
                case "Plants": // 丢出植物卡片
                    AppearCard(GetX(self.C) - self.width / 2, GetY(self.R) - 30, Value, 0, self.CardTime);
                    break;
 
                case "Zombie": // 生成僵尸
                    Value = new Value(), ++oP.NumZombies; // 创建僵尸对象 增加僵尸数量
 
                    // 生成僵尸
                    asyncInnerHTML(Value.CustomBirth(self.R, self.C, 0, "auto"), function(n, m) {
                        EDPZ.appendChild(n), m.Birth();
                        if (m.EName == "oJackinTheBoxZombie" && self.AutoJoker) m.OpenBox(m.id); // 如果是小丑僵尸，直接引爆爆炸
                    }, Value);
                    break;
 
                case "SunNum": // 生成阳光
                    if (Value > 500) AppearSun(GetX(self.C) - self.width / 2, GetY(self.R) - 30, Value - 500, 0), Value = 500; // 大于五百的阳光直接生成一个大的
                    while (Value > 25) AppearSun(GetX(self.C) - self.width / 2, GetY(self.R) - 30, 25, 0), Value -= 25; // 500 以内的，一个一个生成
                    AppearSun(GetX(self.C) - self.width / 2, GetY(self.R) - 30, Value, 0), Value = 0; // 余下的单独生成
                    break;
            }
        },
        ControlBase: function(Type, Ticket) { // 生成底座
            var BaseList = [oFlowerPot, oLilyPad],
                LastBase = null,
                self = this; // 底座
 
            if (self.BasePlant && $P[self.BasePlant.id]) self.BasePlant.canEat = true; // 默认先解除 canEat 状态
            if (Ticket == "Auto" && !self.AutoSummonBase) return; // 如果是尝试自动生成的话，直接返回
 
            switch (Type) {
                case "Summon": // 生成底座
                    self.ControlBase("Delete", "Auto"); // 先尝试删除原绑定的底座
 
                    if (self.CanGrow([], self.R, self.C)) break; // 如果可以直接种植，则直接返回
 
                    for (var Index in BaseList) { // 尝试生成所有种类的底座
                        if (BaseList[Index].prototype.CanGrow([], self.R, self.C)) LastBase = BaseList[Index];
                    }
 
                    if (LastBase) { // 如果可以生成
                        CustomSpecial(LastBase, self.R, self.C); // 生成种类
                        self.BasePlant = LastBase = oGd.$[self.R + "_" + self.C + "_" + 0]; // 获取底座
                        LastBase.canEat = false; // 默认底座是不能被吃的
                    }
                    break;
 
                case "Delete": // 删除绑定的底座
                    if (!self.BasePlant || !$P[self.BasePlant.id]) break; // 如果底座根本不存在，直接返回
 
                    self.BasePlant.Die(); // 顺带删除底座
 
                    break;
            }
        },
        FreshXRay: function(OnlySelf) { // 全局属性，为场上所有花瓶设置 XRAY 
            var self = this,
                Ground = oGd.$,
                R = self.R - 1,
                C = self.C - 1,
                Arr = [0, 1, 2],
                Str, Pla = oGd.$Plantern;
 
            if (OnlySelf) { // 只检查自己
                if (self.AutoSetXRay == false) return; // 不允许改变
                self.SetXRay(false); // 默认关闭，查找周围是否有再开启
                for (var RQ in Arr)
                    for (var CQ in Arr)
                        if (Pla[(1 * RQ + R) + "_" + (1 * CQ + C)]) self.SetXRay(true); // 设置透视
            } else {
                for (var Q in Ground) { // 遍历每一个花瓶，如果是花瓶则自我检查
                    if (Ground[Q] && Ground[Q].EName == "oFlowerVase") Ground[Q].FreshXRay(true);
                }
            }
        },
 
        /*
        	函数介绍: 直接在 (R, C) 位置根据你的信息生成一个罐子，此属性会创建一个新的罐子
        	使用说明: 
        		SetR: 行, SetC: 列
        		VaseColor: 罐子颜色 0普通 1绿色 2僵尸
        		VaseValue: 花瓶内容信息，格式 { "Type": "Plants | Zombie | SunNum", "Value": oSunFlower | oZombie | 300, }	
        		SpecialFunc: 生成前调用的函数（可选）	
        	执行成功后会返回该花瓶的信息。
        */
        SpecialBirth: function(SetR, SetC, VaseColor, VaseValue, SpecialFunc) {
            var Obj = new oFlowerVase;
 
            Obj.PotSize = VaseColor, Obj.VaseValue = VaseValue; // 基本信息
 
            if (SpecialFunc) SpecialFunc(Obj); // 让调用者自己操作花瓶信息
 
            Obj.Birth(GetX(SetC), GetY(SetR), SetR, SetC, [], null);
 
            return Obj;
        },
 
        /*
        	函数介绍: 判断场上是否满足普通砸罐子关卡通关条件
        	通关条件: 场地上没有罐子、且场地上没有僵尸
        */
        GetLevelStatus: function() {
            for (var O in $P)if ($P[O].EName == "oFlowerVase") return false; // 如果有花瓶，直接返回
            for (var O in $Z) if ($Z[O]&&($Z[O].PZ != 0)) return false; // 如果有非魅惑的僵尸，直接返回
            return true;
        }
    });
