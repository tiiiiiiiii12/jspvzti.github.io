var oGargantuar_5 = InheritO(oZombie, {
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
  throwImpnum: 2,
  Lvl: 9,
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
  HP: 3000,
  WalkToLadder: function() {}, //不走梯子
  height: 300,
  BreakPoint: 1,
  NormalDie: function() {
    var a = this;
	if(!a.isDie){
oSym.addTask(300,function(a){
	PlayAudio("gargantuar_thump");
	let A = oZ["getAr" + (a.PZ ? "HZ" : "Z")](a.PZ ? a.ZX - 120 : a.ZX, a.PZ ? a.ZX : a.ZX + 120, a.R),
        Tz = A.length;
        for (let i = Math.max(GetC(a.ZX) - 1,1);i <= Math.min(9,GetC(a.ZX)); i++) {
          for (let l = 0; l <= 3; l++) {
            let m = oGd.$[a.R + "_" + i + "_" + l];
            a.PZ && m && (m.getHurt(a, 3, 1000))
          }
        }
        while (Tz--) {
          (t = A[Tz]) && (t.Altitude == 1) && (t.getHit1(t, 1000*a.level, 0))
        }
},[a]);
    a.PrivateDie(a);
    PlayAudio("GargantuarDie");
    a.EleBody.src = a.PicArr[a.DieGif];
    oSym.addTask(380, ClearChild, [a.Ele]);
    a.HP = 0;
    delete $Z[a.id];
    a.PZ && oP.MonPrgs()
	}
  },
  GoingDie: function() {
    this.NormalDie()
  },
  ExplosionDie:function(){
	  this.CrushDie(this);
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
  flycd:2000,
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
          k && k.jinyin&&(k.num >= 50?ClearChild($(k.Ele.FumeDoor)):(k.HitAttack*=2,k.flycd*=0.5,k.Speed*=2,k.OSpeed*=2,PlayAudio("blover")));
          oSym.addTask(100, function(k) {
            CustomZombie(oImp, k.R, AC, k.PZ ? 0 : 1);
            k && (k.num>=50) && oP.SetTimeoutAirdropZombie(5, 9, 5, k.zl, !k.PZ)
          }, [k]);
          var j = CZombies.prototype;
          k.ChkActs = !k.WalkDirection ? j.ChkActs : j.ChkActs1;
          k.ChkActs1 = j.ChkActs1;
          k.EleBody.src = l;
        },
        [g.id, g.PicArr[[g.NormalGif = g.jinyin&&g.num<50?12:g.ImplessWalkGif, g.AttackGif = g.num<50?13:g.ImplessAttackGif][g.isAttacking]]])
  },
  SunNum: 375,
  EName: "oGargantuar_5",
  CName: "伽刚特尔",
  BodyType:2,
  Produce: '非常强力的僵尸<br>韧性：<font color="#FF0000">极高(3000)</font><br>特点：<font color="#FF0000">半血丢小鬼，砸击植物，免疫击退，倒地时压死身下植物</font><br>精英形态一：<font color="#FF0000">丢小鬼前每隔一段时间空投一只僵尸，扔小鬼时空投五个僵尸</font><br>精英形态二：<font color="#FF0000">每隔一段时间跳到随机位置，丢小鬼后会加速</font><br>这个僵尸很神秘，什么都没有写'
}),
	oNewspaperZombie_5 = InheritO(OrnIIZombies, {
        EName: "oNewspaperZombie_5",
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
        Produce: '他的报纸只能提供"有限"的防御。<br>韧性：<font color="#FF0000">中（700）</font><br>精英形态一：破报进入假死状态，4.5s后狂暴并虚化（可被路灯花显形）<br>精英形态二：速度提升，破报犹豫时间变长(75%减伤)，发怒后碾压植物，并使全场读报类僵尸解封<br>读报僵尸，他总幻想着有叱咤风云的能力，甚至为此付出实践，虽然他还是那个老头，但好歹取得了些成效',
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
    let squash = NewImg(z.SquashHeadId, "images/Plants/Squash/Squash.gif", "position:absolute;left:30px;top:-100px;", 0);
    z.appendChild(squash);
  a.PrivateAct=function(a) {
    let z = a.Ele;
    let s = $(z.SquashHeadId);
    if (!a.Ornaments) {
      return s&&ClearChild(s)
    }
	(a.WalkDirection == a.check) && (a.Ornaments && SetStyle(s, {
            left: a.WalkDirection ? "80px" : "30px"
    }),
    a.check = a.WalkDirection ? 0 : 1);
    for (let i = 3; i >= 0; i--) {
      let p = oGd.$[a.R + "_" + GetC(a.ZX) + "_" + i];
      Z = oZ[a.PZ ? "getHZ1" : "getZ0"](a.ZX, a.R);
      if (a.beAttacked&&a.canWalk(a,a.id)&&(p && p.canEat && a.PZ) || (Z && Z.beAttacked&&Z.Altitude==1)) {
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
        $Z[a.id] && g[h].getHit0(g[h], 1800, 0)
      }
      PlayAudio("gargantuar_thump");
      for (let i = 3; i >= 0; i--) {
        let p = oGd.$[a.R + "_" + GetC(a.ZX) + "_" + i];
        p && $Z[a.id] && p.getHurt(a, 3, 1800);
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
							k.jianshang*=4;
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
oPogoZombie_5=InheritO(oZombie,{
EName:"oPogoZombie_5",
CName:"跳跳僵尸",
HP:600,
OSpeed:6,
Speed:6,
MaxTop:90,
width:180,
height:180,
Lvl:3,
LostPaperSpeed:1.6,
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
HitDown:function(a){//掉落跳杆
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
a.JumpRange=jump||Math.random()*2+0?180:240;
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
ShadowLiveTime:400,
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
      c.Move(Nut,c.OrnTop,c.MaxTop-c.OrnTop);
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
}),
oPoleVaultingZombie_5 = InheritO(OrnNoneZombies, {
        EName: "oPoleVaultingZombie_5",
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
			if(h.num>=50&&k.Stature<=0){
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
  }),
oCatapultZombie_5=InheritO(oZomboni,{
	EName:"oCatapultZombie_5",
	CName:"投石车僵尸",
	HP:850,
	Lvl:5,
	SunNum:200,
	Speed:2.5,
	OSpeed:2.5,
LostPaperSpeed:3,
tasktime:25,
	StandGif: 1,
	DieGif: 5,
	BoomDieGif: 5,
	AttackGif:2,
	Move:true,
	BodyType:1,
width:166,
height:180,
GetDTop:0,
	ballsrc:"images/interface/Zombie_catapult_basketball.png",
	ballAttack:75,
	basketballNum:40,
	Produce: '它操作着重型机器<br>韧性：<font color="#FF0000">中（850）</font><br>精英形态一：<font color="#FF0000">随机投掷僵尸头，若杀死植物则在落点生成僵尸，反之则在投篮车的位置</font><br>精英形态二：<font color="#FF0000">叶子保护伞，投篮球时血量低于170时锁血一段时间</font><br>特点：<font color="#FF0000">碾压植物，投掷篮球</font><br>自从有僵尸提议“把篮球和鸡联系起来想一想”之后，他似乎开窍了许多',
	PicArr: (function() {
			var b = "images/Zombies/CatapultZombie/";
			return ["images/Card/Zombies/Catapult.png", b + "1.gif", b + "Walk.gif", b + "flatTire.gif"+$Random, b + "Throw.gif",b+"BoomDie.gif"+$Random]
	})(),
lookHP:function(c){
	var B = NewEle("dHP"+c.id, "div", "position:absolute;color:yellow;width:80px;height:30px;font-size:12px;z-index:100;" + c.getShadow(c), "", c.Ele);
    oSym.addTask(0, function(c,B) {
      B.innerHTML = (c.OrnHP > 0 ? c.OrnHP + "+" + c.HP : c.HP) +"/"+c.basketballNum+"<br>精英:"+c.jinyin//增加篮球数量的显示（没有找到无篮球的动画qwq)
      oSym.addTask(5, arguments.callee, [c,B])
    }, [c,B])
	},
checkThrow:function(a){
if(a.basketballNum<=0){return a.Move=true}
let num;
let Order=[1,2,3,0];
let Z=oZ[a.PZ?"getArHZ":"getArZ"](a.PZ?100:a.ZX,a.PZ?a.ZX:oS.W,a.R);
let TZ=a.PZ?Z[0]:Z[Z.length-1];
Z.length&&!num&&(a.Move&&(a.Move=false),a.Throw(TZ,TZ.AttackedLX+20,GetY(a.R)-40),num=true)
for (let C=1;C<=GetC(a.ZX);C++){
  for (let i=0;i<Order.length;i++){
let P=oGd.$[a.R+"_"+C+"_"+Order[i]];
a.PZ&&!num&&P&&P.canEat&&(a.Move&&(a.Move=false),a.Throw(P,P.AttackedLX+20, GetY(a.R)-40),num=true)
  }
}
!num&&!a.Move&&(a.Move=true)
},
  getAngle(x, y, lastX, lastY) {
    return (180 / Math.PI) * Math.atan2(y - lastY, x - lastX);
  },
Throw:function(p,X,Y){
var a=this;
var P=p;
a.EleBody.src=a.PicArr[4];
    a.BulletEle = NewImg(
      0,
     a.ballsrc,
      "left:" +
      (a.ZX + (a.WalkDirection?-140:140)) +
      "px;top:" +
      (a.pixelTop + 100) +
      "px;visibility:hidden;z-index:" +
      (a.zIndex + 2)
    );
    var bullet = EditEle(
      a.BulletEle.cloneNode(false), {
        id: "CB" + Math.random(),
      },
      0,
      EDPZ
    );
    oSym.addTask(100, (_) => {
	if(!$Z[a.id])return;
	--a.basketballNum;
	PlayAudio("basketball");
      SetVisible(bullet);
      var x = a.ZX + (a.WalkDirection?-140:140);
      var y = a.pixelTop + 100;
      var RelativePos = [X,Y];
      var s = Math.abs(x - RelativePos[0]);
      var x2 = Math.abs(x - s);
      var gravity = 0.2;
      var vy = -10;
      var vx = -(gravity * s) / (2 * vy);
      var lastTime = 0;
      var zY = RelativePos[1];
      var [lastX, lastY] = [x, y];
      var defAngle = a.getAngle(x - (a.PZ?vx:-vx), y + vy + gravity, lastX, lastY);
      (function drawFrame() {
        vy += gravity;
        bullet.style.left = (x -= (a.PZ?vx:-vx)) + "px";
        bullet.style.top = (y += vy) + "px";
		bullet.style.transform = `rotate(${
          a.getAngle(x, y, lastX, lastY) - defAngle - 25
        }deg)`;
        if ((a.PZ? x <= X && y>=Y : x >= X && y>=Y) || s < 40) {
          bullet && ClearChild(bullet);
if($P[P.id]){
a.jinyinCustom(a,P.HP<=150?X:a.ZX,Y);
P.getPea(a, 3, a.ballAttack*a.level);
}else if($Z[P.id]){
a.jinyinCustom(a,P.HP<=150?X:a.ZX,Y);
P.getHit2(P,a.ballAttack*a.level,0)
}else{
a.jinyinCustom(a,a.ZX,Y);
}
          $Z[a.id]&&(a.EleBody.src=a.PicArr[a.NormalGif],
					 oSym.addTask(a.cd,function(a){
						 $Z[a.id]&&a.checkThrow(a)
					 },[a]));
          return;
        }
        var currTime = new Date().getTime();
        var timeToCall = Math.max(0, 50 / 3 - (currTime - lastTime)) / 10;
        oSym.addTask(timeToCall, drawFrame);
        lastTime = currTime + timeToCall;
        [lastX, lastY] = [x, y];
      })();
    })
},
	cd:1,
	jinyinCustom:function(){},
	JudgeIce:function(){},
	getSnowPea:OrnNoneZombies.prototype.getSnowPea,
	getFirePea:OrnNoneZombies.prototype.getFirePea,
	prepareBirth:CZombies.prototype.prepareBirth,
GoingDie:function(){
var b=this;
b.beAttacked=0;
b.AutoReduceHP(b.id)
},
		beAttackedPointL: 0,
		beAttackedPointR: 150,
		BreakPoint: 90,
	flatTire: function() {
			var b = this;
			b.EleBody.src = "images/Zombies/CatapultZombie/flatTire.gif";
			b.beAttacked = 0;
			b.HP = 0;
			b.getHit0 = b.getHit1 = b.getHit2 = b.getHit3 = function() {};
			b.ChkActs = b.ChkActs1 = function() {};
			oSym.addTask(290,
			function(e, c) {
				var d = $Z[e];
				d && d.NormalDie()
			},
			[b.id, b.EleBody])
		},
	PrivateDie:function(a){
		ClearChild($(a.Ele.jinyinImg))
	},
	PrivateAct:function(a){
a.Move&&a.canWalk(a,a.id)&&(GetC(a.ZX+30)<=8)&&a.basketballNum>0&&a.checkThrow(a);
a.JudgeDirection(a);
},
BlockHPTime:1000,
JudgeDirection:function(a){},
	jinyinAct:function(a){
		a.num=a.Privatenum||Math.random()*100;
	var z = a.Ele;
    z.jinyinImg = "jinyin_" + Math.random();
	if(a.num>=50){
			let jinyinImg = NewImg(z.jinyinImg, "images/Plants/UmbrellaLeaf/UmbrellaLeaf.gif", "position:absolute;opacity:.5;left:-100px;top:-40px;", 0);
    z.appendChild(jinyinImg);
	a.JudgeDirection=function(a){
	var P = a.Ele;
      (a.WalkDirection == a.check) && ($(P.jinyinImg)&&SetStyle($(P.jinyinImg), {
            transform: a.WalkDirection ? "rotateY(0deg)" : "rotateY(180deg)",
            left: a.WalkDirection ? "40px" : "-100px"
          }),
        a.check = a.WalkDirection ? 0 : 1);
	};
	a.getHit=a.getHit0=a.getHit1=a.getHit2=a.getHit3=function(a,d){
		var Att=Math.min(d,a.HP-a.MaxHP*0.2);
		if(Att==a.HP-a.MaxHP*0.2){
			a.cd=0;
			a.CanRebound=true;
			$(a.Ele.jinyinImg).style.opacity=1;
			oSym.addTask(a.BlockHPTime,function(a){
				$Z[a.id]&&a.CanRebound&&(ClearChild($(a.Ele.jinyinImg)),a.CanRebound=false,a.getHit=a.getHit0=a.getHit1=a.getHit2=a.getHit3=OrnNoneZombies.prototype.getHit);
			},[a])
		};
		OrnNoneZombies.prototype.getHit0(a,Att)
	};
	}else{
	let jinyinImg = NewImg(z.jinyinImg, "images/Zombies/Zombie/ZombieHead.png", "position:absolute;left:30px;top:80px;", 0);
    z.appendChild(jinyinImg);
	a.JudgeDirection=function(a){
	var P = a.Ele;
      (a.WalkDirection == a.check) && (SetStyle($(P.jinyinImg), {
            transform: a.WalkDirection ? "rotateY(180deg)" : "rotateY(0deg)"
          }),
        a.check = a.WalkDirection ? 0 : 1);
	};
		a.jinyinCustom=function(a,X,Y){
			let z=CustomZombie(oZombie,GetR(Y),Math.max(GetC(X),3),!a.PZ);
			z.jinyinnum=0;
			z.Privatenum=30;
			z.PrivateBirth=function(b){
				b.EleBody.style.top=b.height+"px";
				b.AppearDownZ(b)
			}
		};
	a.checkThrow=function(a){
if(a.basketballNum<=0){return a.Move=true}
let num;
let Order=[1,2,3,0];
let Z=oZ[a.PZ?"getArHZ":"getArZ"](a.PZ?100:a.ZX,a.PZ?a.ZX:oS.W,a.R);
let TZ=Z[Math.floor(Math.random()*Z.length)];
Z.length&&!num&&(a.Move&&(a.Move=false),a.Throw(TZ,TZ.AttackedLX+20,GetY(a.R)-40),num=true);
if(a.PZ){
let Plist=[];
for (let C=1;C<=GetC(a.ZX);C++){
  for (let i=0;i<Order.length;i++){
	  let P=oGd.$[a.R+"_"+C+"_"+Order[i]];
	  if(P && ((Plist.findIndex(P=>P.C===C))!=-1)) continue;//如果已有植物被锁定则跳过本格
	  P&&P.canEat&&Plist.push(P);
  }
}
let HitP=Plist[Math.floor(Math.random()*Plist.length)];
Plist.length&&!num&&(a.Move&&(a.Move=false),a.Throw(HitP,HitP.AttackedLX+20,GetY(a.R)-40),num=true);
}
!num&&!a.Move&&(a.Move=true)
};
		a.ballAttack*=2;
		a.ballsrc="images/Zombies/Zombie/ZombieHead.png";
		a.cd*=100;
	}
	},
	getFirePeaSputtering:OrnNoneZombies.prototype.getFirePeaSputtering,
	getPea:OrnNoneZombies.prototype.getPea,
	getFreeze:CZombies.prototype.getFreeze,
	getHit:OrnNoneZombies.prototype.getHit,
	getHit0:OrnNoneZombies.prototype.getHit0,
	getHit1:OrnNoneZombies.prototype.getHit1,
	getHit2:OrnNoneZombies.prototype.getHit2,
	getHit3:OrnNoneZombies.prototype.getHit3,
	getSlow:CZombies.prototype.getSlow,
	AttackZombie:CZombies.prototype.AttackZombie,
	BirthCallBack:CZombies.prototype.BirthCallBack,
	ChkActs:CZombies.prototype.ChkActs,
	AttackZombie:oZomboni.prototype.AttackZombie
})
