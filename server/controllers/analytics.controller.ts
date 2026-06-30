import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middlewares/auth.middleware";

export const getAnalyticsSummary = async (req: AuthRequest, res: Response) => {
  try {
    const [
      downloads,
      likes,
      bookmarks,
      comments,
      uploads,
      logins,
      activeUsers
    ] = await prisma.$transaction([
      prisma.download.count(),
      prisma.like.count(),
      prisma.bookmark.count(),
      prisma.comment.count(),
      prisma.projectFile.count(),
      prisma.activityLog.count({ where: { action: "LOGIN" } }),
      prisma.activityLog.findMany({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 24 * 60 * 60 * 1000) // past 24 hours
          }
        },
        select: {
          userId: true
        }
      })
    ]);

    const dailyActiveUsers = new Set(
      activeUsers
        .map(u => u.userId)
        .filter((id): id is string => id !== null)
    ).size;

    res.json({
      success: true,
      data: {
        downloads,
        likes,
        bookmarks,
        comments,
        uploads,
        logins,
        dailyActiveUsers
      }
    });
  } catch (error) {
    console.error("Get Analytics Summary Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch analytics summary" });
  }
};

export const getAnalyticsReport = async (req: AuthRequest, res: Response) => {
  try {
    const { range } = req.query; // 'daily', 'weekly', 'monthly', 'yearly'
    const reportRange = (range as string) || "daily";

    let dateLimit = new Date();
    if (reportRange === "daily") {
      dateLimit.setDate(dateLimit.getDate() - 7); // past 7 days
    } else if (reportRange === "weekly") {
      dateLimit.setDate(dateLimit.getDate() - 30); // past 30 days
    } else if (reportRange === "monthly") {
      dateLimit.setMonth(dateLimit.getMonth() - 12); // past 12 months
    } else if (reportRange === "yearly") {
      dateLimit.setFullYear(dateLimit.getFullYear() - 5); // past 5 years
    }

    // Query downloads, likes, and activity logs
    const [downloads, likes, logins] = await prisma.$transaction([
      prisma.download.findMany({
        where: { downloadedAt: { gte: dateLimit } },
        select: { downloadedAt: true }
      }),
      prisma.like.findMany({
        where: { createdAt: { gte: dateLimit } },
        select: { createdAt: true }
      }),
      prisma.activityLog.findMany({
        where: {
          action: "LOGIN",
          createdAt: { gte: dateLimit }
        },
        select: { createdAt: true }
      })
    ]);

    // Format grouping dates helper
    const groupData = (items: { date: Date }[], formatType: string) => {
      const counts: Record<string, number> = {};
      items.forEach(item => {
        let key = "";
        const d = new Date(item.date);
        if (formatType === "daily") {
          key = d.toISOString().split("T")[0]; // YYYY-MM-DD
        } else if (formatType === "weekly") {
          const day = d.getDay();
          const diff = d.getDate() - day + (day === 0 ? -6 : 1);
          const weekStart = new Date(d.setDate(diff));
          key = weekStart.toISOString().split("T")[0];
        } else if (formatType === "monthly") {
          key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; // YYYY-MM
        } else if (formatType === "yearly") {
          key = `${d.getFullYear()}`; // YYYY
        }
        counts[key] = (counts[key] || 0) + 1;
      });
      return counts;
    };

    const formattedDownloads = groupData(downloads.map(d => ({ date: d.downloadedAt })), reportRange);
    const formattedLikes = groupData(likes.map(l => ({ date: l.createdAt })), reportRange);
    const formattedLogins = groupData(logins.map(l => ({ date: l.createdAt })), reportRange);

    // Merge keys to build structured reports
    const allKeys = Array.from(new Set([
      ...Object.keys(formattedDownloads),
      ...Object.keys(formattedLikes),
      ...Object.keys(formattedLogins)
    ])).sort();

    const timeline = allKeys.map(key => ({
      period: key,
      downloads: formattedDownloads[key] || 0,
      likes: formattedLikes[key] || 0,
      logins: formattedLogins[key] || 0
    }));

    res.json({
      success: true,
      data: timeline
    });
  } catch (error) {
    console.error("Get Analytics Report Error:", error);
    res.status(500).json({ success: false, message: "Failed to generate analytics report" });
  }
};
