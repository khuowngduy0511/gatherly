using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Domain;

namespace Persistence
{
    public class DbInitializer
    {
        public static async Task SeedData (AppDbContext context)
        {
            if (context.Activities.Any()) return;

            var activites = new List<Activity>
            {
                
                new()
                {
                    Title = "Hoạt động đã qua 1",
                    Date = DateTime.Now.AddMonths(-2),
                    Description = "Hoạt động diễn ra cách đây 2 tháng",
                    Category = "ẩm thực",
                    City = "Hồ Chí Minh",
                    Venue = "Chợ Bến Thành, Quận 1, Thành phố Hồ Chí Minh",
                    Latitude = 10.7725,
                    Longitude = 106.6980,
                },
                new()
                {
                    Title = "Hoạt động đã qua 2",
                    Date = DateTime.Now.AddMonths(-1),
                    Description = "Hoạt động diễn ra cách đây 1 tháng",
                    Category = "văn hóa",
                    City = "Hà Nội",
                    Venue = "Văn Miếu - Quốc Tử Giám, Đống Đa, Hà Nội",
                    Latitude = 21.0285,
                    Longitude = 105.8355
                },
                new()
                {
                    Title = "Hoạt động sắp tới 1",
                    Date = DateTime.Now.AddMonths(1),
                    Description = "Hoạt động sẽ diễn ra sau 1 tháng",
                    Category = "văn hóa",
                    City = "Hà Nội",
                    Venue = "Hoàng thành Thăng Long, Ba Đình, Hà Nội",
                    Latitude = 21.0359,
                    Longitude = 105.8412
                },
                new()
                {
                    Title = "Hoạt động sắp tới 2",
                    Date = DateTime.Now.AddMonths(2),
                    Description = "Hoạt động sẽ diễn ra sau 2 tháng",
                    Category = "âm nhạc",
                    City = "Hồ Chí Minh",
                    Venue = "Nhà hát Thành phố Hồ Chí Minh",
                    Latitude = 10.7769,
                    Longitude = 106.7030
                },
                new()
                {
                    Title = "Hoạt động sắp tới 3",
                    Date = DateTime.Now.AddMonths(3),
                    Description = "Hoạt động sẽ diễn ra sau 3 tháng",
                    Category = "ẩm thực",
                    City = "Hội An",
                    Venue = "Phố cổ Hội An, Quảng Nam",
                    Latitude = 15.8801,
                    Longitude = 108.3380
                },
                new()
                {
                    Title = "Hoạt động sắp tới 4",
                    Date = DateTime.Now.AddMonths(4),
                    Description = "Hoạt động sẽ diễn ra sau 4 tháng",
                    Category = "ẩm thực",
                    City = "Đà Nẵng",
                    Venue = "Chợ Hàn, Hải Châu, Đà Nẵng",
                    Latitude = 16.0678,
                    Longitude = 108.2240
                },
                new()
                {
                    Title = "Hoạt động sắp tới 5",
                    Date = DateTime.Now.AddMonths(5),
                    Description = "Hoạt động sẽ diễn ra sau 5 tháng",
                    Category = "văn hóa",
                    City = "Huế",
                    Venue = "Đại Nội Huế, Thành phố Huế",
                    Latitude = 16.4698,
                    Longitude = 107.5786
                },
                new()
                {
                    Title = "Hoạt động sắp tới 6",
                    Date = DateTime.Now.AddMonths(6),
                    Description = "Hoạt động sẽ diễn ra sau 6 tháng",
                    Category = "âm nhạc",
                    City = "Hồ Chí Minh",
                    Venue = "Nhà hát Hòa Bình, Quận 10, Thành phố Hồ Chí Minh",
                    Latitude = 10.7735,
                    Longitude = 106.6678
                },
                new()
                {
                    Title = "Hoạt động sắp tới 7",
                    Date = DateTime.Now.AddMonths(7),
                    Description = "Hoạt động sẽ diễn ra sau 7 tháng",
                    Category = "du lịch",
                    City = "Ninh Bình",
                    Venue = "Quần thể danh thắng Tràng An, Ninh Bình",
                    Latitude = 20.2506,
                    Longitude = 105.9745
                },
                new()
                {
                    Title = "Hoạt động sắp tới 8",
                    Date = DateTime.Now.AddMonths(8),
                    Description = "Hoạt động sẽ diễn ra sau 8 tháng",
                    Category = "phim ảnh",
                    City = "Hà Nội",
                    Venue = "Trung tâm Chiếu phim Quốc gia, Ba Đình, Hà Nội",
                    Latitude = 21.0227,
                    Longitude = 105.8194
                }
            };

            context.Activities.AddRange(activites);

            await context.SaveChangesAsync();
        }
    }
}