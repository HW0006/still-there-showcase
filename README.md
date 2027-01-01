# Still There? / 還在嗎？

**The picture is clean. Is the danger still there?** → [Open the page](https://hw0006.github.io/still-there-showcase/)
**畫面變乾淨了。危險還在嗎？** → [打開頁面](https://hw0006.github.io/still-there-showcase/)

![Illustration: a friendly robot pours tea for a group of people around a table at sunset](img/together.jpg)

Robots, cars and games use AI to clean up grainy pictures. I built a check that catches it when the AI cleans away something you could trip on, like a tidy-up that throws out your keys. The ordinary AI wiped away most of the dangers. My first version was held back by my own rules; the second passed every limit I had set before testing. Other people's AI can be plugged in too, and it covers places beyond the hospital.

機器人、汽車和遊戲都用 AI 把有雜訊的畫面清乾淨。我做了一個檢查工具，專門抓 AI 把會絆倒人的東西也清掉的時候，就像打掃時把鑰匙也丟了。普通 AI 清掉了大部分危險物；我的第一版被自己的規則擋下，第二版通過了測試前定好的每一條標準。別人的 AI 也能接進來檢查，還能用在病房以外的地方。

I also tried the check on tools people really use. NVIDIA's cleaner kept 15 of 16 hazards, and the alarm caught the one it lost. Intel's cleaner, used the normal way, did as well as mine. These were simulated rooms, with no robot.

我也用大家真的在用的工具試過。NVIDIA 的清畫面 AI，16 個危險物留下 15 個，警報抓到弄丟的那個。Intel 的照正常方式用，和我的一樣好。這些都是模擬的房間，沒有機器人。

**Limits / 限制:** drawn rooms, small pictures, mostly tiny things; not a safety certificate. 畫出來的房間、小圖、主要是很小的東西；不是安全認證。

Summary only; the code is private. Questions are welcome in Issues. 這裡只有摘要，程式碼是私人的。有問題歡迎留在 Issues。

Heidi Wang, December 31, 2026, with Claude as a coding partner. Credits: PyTorch, Blender, Kajiya, Ronneberger et al., Chaitanya et al., Inigo Quilez, Intel Open Image Denoise, NVIDIA ovrtx and OptiX, OpenUSD. Updated January 1, 2027. Licence: CC BY-NC-ND 4.0.
