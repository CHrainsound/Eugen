import * as hmUI from '@zos/ui'
import { Time } from '@zos/sensor'

WatchFace({
  onInit() {
    this.timeSensor = new Time()
    this.monthWidget = null
    this.day1Widget = null
    this.day2Widget = null
    this.monthOpts = null
    this.day1Opts = null
    this.day2Opts = null

    this.monthArray = []
    for (var i = 0; i < 12; i++) {
      var idx = i < 10 ? '000' + i : '00' + i
      this.monthArray.push('month_0000_' + idx + '.png')
    }

    this.dayFirstArray = []
    for (var i = 0; i < 4; i++) {
      this.dayFirstArray.push('day_0001_000' + i + '.png')
    }

    this.daySecondArray = []
    for (var i = 0; i < 10; i++) {
      this.daySecondArray.push('imagelist_0003_000' + i + '.png')
    }
  },

  build() {
    this.drawBackground()
    this.drawWeekday()
    this.drawTime()
    this.drawArcDate()
    this.updateDate()
    this.startTimer()
  },

  drawBackground() {
    hmUI.createWidget(hmUI.widget.IMG_ANIM, {
      x: 0,
      y: 0,
      anim_path: 'anim',
      anim_prefix: 'anim',
      anim_ext: 'png',
      anim_fps: 60,
      repeat_count: 0,
      anim_size: 146,
      anim_status: hmUI.anim_status.START
    })
  },

  drawWeekday() {
    var weekArray = []
    for (var i = 0; i < 7; i++) {
      weekArray.push('imagelist_0001_000' + i + '.png')
    }
    hmUI.createWidget(hmUI.widget.IMG_WEEK, {
      x: 50,
      y: 60,
      week_en: weekArray,
      week_tc: weekArray,
      week_sc: weekArray
    })
  },

  drawTime() {
    var timeArray = []
    for (var i = 0; i < 10; i++) {
      timeArray.push('imagelist_0002_000' + i + '.png')
    }

    hmUI.createWidget(hmUI.widget.IMG_TIME, {
      hour_zero: 1,
      hour_startX: 30,
      hour_startY: 280,
      hour_array: timeArray,
      hour_space: 4,
      hour_align: hmUI.align.LEFT,
      minute_zero: 1,
      minute_startX: 110,
      minute_startY: 370,
      minute_array: timeArray,
      minute_space: 4,
      minute_align: hmUI.align.LEFT,
      minute_follow: 0
    })
  },

  drawArcDate() {
    var centerX = 440
    var centerY = 200
    var radius = 190

    var positions = []
    var startAngle = -50
    var endAngle = 30
    var count = 4
    var angleStep = (endAngle - startAngle) / (count - 1)

    for (var i = 0; i < count; i++) {
      var angle = startAngle + i * angleStep
      var rad = angle * Math.PI / 180
      positions.push({
        x: centerX + radius * Math.sin(rad),
        y: centerY - radius * Math.cos(rad)
      })
    }

    this.monthOpts = {
      x: positions[0].x,
      y: positions[0].y - 60,
      angle: -10,
      w: 85,
      h: 82,
      src: this.monthArray[0]
    }
    this.monthWidget = hmUI.createWidget(hmUI.widget.IMG, this.monthOpts)

    hmUI.createWidget(hmUI.widget.IMG, {
      x: positions[1].x - 18,
      y: positions[1].y + 48,
      angle: -15,
      h: 35,
      src: 'image_sepret.png'
    })

    this.day1Opts = {
      x: positions[2].x - 85,
      y: positions[2].y + 78,
      h: 50,
      w: 60,
      angle: -10,
      src: this.dayFirstArray[0]
    }
    this.day1Widget = hmUI.createWidget(hmUI.widget.IMG, this.day1Opts)

    this.day2Opts = {
      x: positions[3].x - 155,
      y: positions[3].y + 85,
      h: 50,
      w: 60,
      angle: -14,
      src: this.daySecondArray[0]
    }
    this.day2Widget = hmUI.createWidget(hmUI.widget.IMG, this.day2Opts)
  },

  startTimer() {
    this.timeSensor.onPerMinute(() => this.updateDate())
  },

  updateDate() {
    var month = this.timeSensor.getMonth()
    var day = this.timeSensor.getDate()

    if (this.monthWidget) {
      this.monthOpts.src = this.monthArray[month - 1]
      this.monthWidget.setProperty(hmUI.prop.MORE, this.monthOpts)
    }

    if (this.day1Widget) {
      this.day1Opts.src = this.dayFirstArray[Math.floor(day / 10)]
      this.day1Widget.setProperty(hmUI.prop.MORE, this.day1Opts)
    }

    if (this.day2Widget) {
      this.day2Opts.src = this.daySecondArray[day % 10]
      this.day2Widget.setProperty(hmUI.prop.MORE, this.day2Opts)
    }
  },

  onDestroy() {
  }
})
