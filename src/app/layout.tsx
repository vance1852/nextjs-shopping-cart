export const metadata = {
  title: "购物车",
  description: "一个简洁的购物车应用",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body
        style={{
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif',
          margin: 0,
          backgroundColor: "#f5f5f7",
          color: "#1d1d1f",
        }}
      >
        {children}
      </body>
    </html>
  );
}
