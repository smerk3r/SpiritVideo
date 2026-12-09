package dev.projectfix.spiritvideo
import android.app.Activity
import android.os.Bundle
import android.graphics.Color
import android.view.Gravity
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView

class MainActivity : Activity() {
 override fun onCreate(savedInstanceState: Bundle?) {
  super.onCreate(savedInstanceState)
  val root=LinearLayout(this).apply { orientation=LinearLayout.VERTICAL; gravity=Gravity.CENTER; setPadding(32,32,32,32); setBackgroundColor(Color.rgb(20,20,34)) }
  root.addView(TextView(this).apply { text="SpiritVideo"; textSize=30f; gravity=Gravity.CENTER; setTextColor(Color.WHITE) })
  listOf("Эдит","Баннер","Текст").forEach { label -> root.addView(Button(this).apply { text=label }) }
  setContentView(root)
 }
}