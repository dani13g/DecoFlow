"use client"

import ProjectCard from "./ProjectCard"

interface Project {
  id: string
  title: string
  client: string
  imageUrl: string
  status: "in-progress" | "completed" | "archived"
  statusLabel: string
  progress: number
  teamMembers: string[]
  lastUpdated: string
  completedDate?: string
}

const projects: Project[] = [
  {
    id: "1",
    title: "שיפוץ דירת גן - תל אביב",
    client: "משפחת כהן",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEv7mCqmIarii4ZmICfWlTxenGdBc_YHYpGjDxmzWX9eex9EmZXTS9z4pjCLfHsJ8efYs9luK10WHXZFhdZqdYqHU-14Ivl4Ttf25Y20p7pR9fcNeNyuTCmc3YPWW3WoMNUp7pOLVM8KkkRgBbjuOPOV4AzyxItyljhcIWsTwtVFhm0wFN10nfX-gpVU6cx-Vex32AMbKCjcZwi0SXC759lOdCWfTKthgj81nOva_NjXIEqpId0PQc8U4Ujtbran6g04sWan453VIX",
    status: "in-progress",
    statusLabel: "בתהליך",
    progress: 65,
    teamMembers: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCrvp7P9LANzf8GsM9el_HcWFjYF0vx5JlrCVjpGQtA1KLlHjpM8A-8Ae01ndsLEMk1mlG7h8HCqv7tqcJsFSulQxkQeVXVU35c4NDdu4VHAXcYfb6VkRlIsTJrX207Z23vjm_Fc4apf7Yp9g0kEyO17XoC6uBTX7Qr30TR1kuAL9y0HAXd4tLr0edcwyzRhhGcvh1ms3kRsTwi3x9a1QgRymi7kUQhIc1hozvonEuKjxferbir3TQGGIo9UHUUJKvsBr3ELc_I3DWl",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBiwdw0VsdJE0-IINT-OSxPtnz2MTnnGbzmdGSGuFnU6duy4zQgGZMdf8jpp9gZ6DKMaphuKBCLO8Cvtqkb43MZWUAGGmM1OlmMV1YIXRo-jWnqyWc9ItYi0jQ5J34Ke3FZyQdR06i7xOHCZ-5vpNUvYN6bLbCsKUuWjAuVBotoZkO4FFEqy1cv5i8egqnvwrzD41jRsUnUx6odQJiHdXzBSOFbBBK7U86jRVoPydfttmxAVMCx4V73nlBL95NRU8V6U89W_B-SYeSP",
    ],
    lastUpdated: "עודכן לפני יומיים",
  },
  {
    id: "2",
    title: "וילה שרון - הרצליה פיתוח",
    client: "רונית ודניאל לוי",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBceos3F7GqL7N2NaDgX9q5IpgTEJFgJ8kthWDY8Uk7swak4blNIja2-UI6Qld9jt7DznSUDSAUv2b-aS1ycpwZEeo9qiqjdrcE9TNszIU3XW6JmI2j-gCWwylyfLpCc-nYvaV7A4Xfv7RcXw0m-OX9alSMQZlLhObOEusRIcyMgNshtyMgiUPkK-EaIXgjyDV40pKJEi6_NGn02hPOvBJed_zSM7coo0J3n9GUWhPcK40AXB6rvwXbdkhlDLncYauVbakn18JgApsj",
    status: "in-progress",
    statusLabel: "בתהליך",
    progress: 30,
    teamMembers: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAs-hB2VJgpynMVdGptC1YBKzHjYhuxUDdt-y_33mLUDEos7fDsyp1PqkJXXe8_SLdtBYsdwzlr5HD1U0lrIWDZQyMxi7r4WSKzbHvcEkwUzTwq4uUVpyHJwsTgMm_wxg4CJoUWcNF3_n5680-dC3dUmtDqZxTarMxW4qZaV7kDLtf8pfpZYPg1Px0QyWkVierVBDbvjs6AUmYNpDlpqKG8VzsRON5vqUDqbBkIkQEl7WeAgnL972vw14eCf0jySDlxHHTWNiAp3fyv",
    ],
    lastUpdated: "עודכן היום",
  },
  {
    id: "3",
    title: "עיצוב פנים פנטהאוז",
    client: "חברת הייטק אחזקות",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBQY8RmIg-DKxfqsYWGCveQUIS3KqmMLADJQt8JE61VdndgRaqoQB8dWEuMhk7VFPZK5nRIf1REfg4hrTHEHtrgmAznWU8gNtM2PSNhDRf0udAkxqoKMqVIFARPwAeg6Cj36ZrHuXctFvR91Pq4npvob1IcHweYDeJFVDGZ6kiDZL5-0Tgm-SUPcHaOgVvfaU_k9cFBReYCD09Vd2JKPbuSBdA5goGu1Wunmm1RJiOepB1nrQsQROUEVHewz8ZLaKDGIlvVCbWimZmb",
    status: "completed",
    statusLabel: "הסתיים",
    progress: 100,
    teamMembers: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAweLFVm9ILuXe1oVq4DEByMYCYTdjq6zxfss6psAEjC30cBIjdO9VqbkV7_SYyI_pFm0gD7FmGXegbYkB4NNT3z6Q6Avbpo3Qt5eGOFR_vmvjXgrknnq4AZXW8uDH7hlcUuhKVDXDefeUpkudyf0_KSzOeSaXTycbsj7byaTsstRim3ueMFVDVK1Y974HmXM_Tdu-adsWGzOoM-hjdMMMJaTyUj1ovhyO1mn-FammCs4PPCerOXKMuXsKRPz_uTwON-zUK7YZ4NrjA",
    ],
    lastUpdated: "12 אוק׳ 2023",
    completedDate: "12 אוק׳ 2023",
  },
  {
    id: "4",
    title: "משרדי גוגל החדשים",
    client: "Google Israel",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCmHVGDmBC-IH6-VE-NF5MmN5dbZ_FdkEEWtkJI3VqpMn58GIeKNi-7ikOswjvUM02KQjN3vtKDsJEeWI40o1HUGTBPaTnzql5qKXlFcF8mfwjMz-TCfOMxoo2PUY8VWugb0gTfnwoQu3etYtujLpEcgxDcyF5nS-HBqX13WrVYYAtdLbArNE2WQCYboeOmzGg1KdnlLHyRTyBtd8lIj4cEp_bNAvNHvW1gjsj8zz4YKStg_H1NV-IEOioRb8sY2rS7Hj1cskEqx5On",
    status: "in-progress",
    statusLabel: "בתהליך",
    progress: 85,
    teamMembers: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDG2EkiKGKsaQr5Ub_19Ma6Qo_hk1GQRdEJ63phYtPoEcwa0KvZolCmNPu5ua4FEoD1hBDl-02YKoG1LpUGybAw8dVTRA3PL-JQCNT51fjvmFHdMb3KnETdFTrHVnOz5N-2jxlIN4_lamPp2AKUrDjlhuN9LlvFpSYInUgXOUIe3zoXPOrcP0HwnxEYVoKcHP4iy6ACPZ-17wvdK6WWL1vBZ98wb4pE3LmR6Gr5VWd15q_qYm0BHbwTn8_YIPpoPrGMnILjBS9ZLiDx",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAYgDDuWDcDnUrTYt4Om5FUun-RRHx_6t-xS7wWqjfDSVQQ_bUYmbAjMHz9Fd1oCzN0bk2pVZgWInqN4an8EL81wHL2WSFjpcYGXemix4g2monrZb0jjMGtJ9XfLYwJeTNw0uzSRf2XqqoD3NfURZoJIDyoQUV4IcrzA-xmBK5fy0F5RV5kJtVWC3-VDXadnGASg7rE4ew2n753PVimflm2EKtzuhH2Wu-DLhzE6Ix-_ZHrem-Zd0DV21xUr7_5WSAMEzWIMjvgLOw7",
    ],
    lastUpdated: "עודכן לפני שעה",
  },
  {
    id: "5",
    title: "קפה בוטיק רוטשילד",
    client: "יזמות נדל\"ן",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC9z3sl3g-txJstsyIz-QzjseNkDPLCBggHYho-kDEpT2VSHdBvqXRVaqnzEL1sBeVS5x50u0bINtkaBbTWhn1JKADuKw1RpxFhX9Yj9avUER_rrX5MqKTJDuVVGPV1pmld3_TZIzCyn-FvuR37R8ABoN4KqrNRCLfhztx2QQc6Celfq7OzYp4sQ5ccDSy3fCCjmb9L3KZYJLvNzdxc4nZzMQaFkRJHmUl9Oyj1bnRSRQ_U0TnYWTxaUi1nesVCYr6CRBtvnwGgvVfc",
    status: "archived",
    statusLabel: "ארכיון",
    progress: 100,
    teamMembers: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAxP4dIbUv3MusprQANRylq1NGTf4AkC947GqzSI-RQmGRQSd2eaDtn0h33txnZAknxeVaBLjfygMxU1xGyeKMxjV78ZgOKMX4fJzu5QRbiLgOPR2r7SY7DtezSjWYqmrtREbVkyZ8WAlnEeC3b8cMRxigL05uH_usU14qlflf2-fTUtdrNxyhyeQ4ka-M_WTDqcs0LISBFrhUWUblPsneQTGd1WUcL39Zr_iqopivhTcOA7YXr8MvJj88WSwCJ7FHXi-KuTZc2Ee_A",
    ],
    lastUpdated: "05 ספט׳ 2023",
    completedDate: "05 ספט׳ 2023",
  },
  {
    id: "6",
    title: "שיפוץ חדר אמבטיה ראשי",
    client: "שרה אהרוני",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCSVds8V9qvlB8FJkF2NAGX6LmLU1pae0oOgtONt3gPKzeG1ehGqGJOHpKzdNYEEb8qWaMG8HxXGbVV-9Auy1fWzdHBVnfrIrtyZCzkvK7Fj5_GR1uJJ5hvYGd1EYFLzZwl92_4EWounSPiTalwrz5-XrfnPiNcmR28SZI9so112Z_kWcPhEBAPBRBvcTt9Ihi2LKOFPCYYRzuwauuik_Z6aWTSKiw0fDxEaiS6HzUxDH5GmuhrMONc5mDBNt44cnO1zgj-NnPm4gi6",
    status: "in-progress",
    statusLabel: "בתהליך",
    progress: 15,
    teamMembers: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCIJNAHZ7sxAFAaigzalEb1w-oKNyBg8eJ-jbw-MdWDBnrASzK9UGU17RV0c_gqINANDkD0Wwxes5fpHxEF3jkb8YuluFy2vyI6vT7qDPIB1zVoZPQlmlzcI-rWAaxixWxdsDHJ7RN_l-xyMDho1jBWtypP-jQfqu_3DIyc4zQ3uDxOiqOUiTha0lLBCTvNNEJVY36J6guRpjv9LnesYa2IteQZgA9gx9sMe84ZD4VSNXXEPD1pnm_oZ2LyLJykHtBxPrMoXsr65qB7",
    ],
    lastUpdated: "עודכן לפני 5 ימים",
  },
]

export default function ProjectsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.id} {...project} variant="projects" />
      ))}
    </div>
  )
}

