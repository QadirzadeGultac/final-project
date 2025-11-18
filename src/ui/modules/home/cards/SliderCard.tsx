import { Card, Image, Button } from "@mantine/core";
import SliderVM from "@/ui/modules/home/cards/SliderVM";
import rightIcon from "@/assets/right-arrow.svg";

const SliderCard = () => {
  const { img, prev, next } = SliderVM({ intervalMs: 3000 });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "1800px",
          height: 290,
          backgroundColor: "#fd0",
          transform: "translateY(-50%) rotate(-33deg)",
          position: "absolute", // absolute etməliyik
          top: "39%", // mərkəzləşdiririk
          left: "-15%",
          zIndex: 0, // ən arxada olacaq
        }}
      ></div>
      <Card
        className="position relative"
        style={{
          position: "relative",
          paddingLeft: 0,
          backgroundColor: "transparent",
          borderBlockColor: "none",
          paddingTop: 20,
          width: 1400, height: 795
        }}
      >
        {/* Arxa div */}
        {/* Prev button */}
        <Button
          variant="light"
          style={{
            width: 67,
            height: 134,
            textAlign: "end",
            borderBottomLeftRadius: 9999,
            borderTopLeftRadius: 9999,
            backgroundColor: "#fd0",
            position: "absolute",
            top: "50%",
            left: 0,
            transform: "translateY(-50%) rotate(180deg)",
            zIndex: 10, // div-dən üstdə olacaq
          }}
          onClick={prev}
        >
          <img style={{ width: 28, height: 28 }} src={rightIcon} alt="left" />
        </Button>

        {/* Image */}
        <Image
          src={img}
          className="flex shadow-lg order-1"
          radius="20px"
          style={{ zIndex: 5, position: "relative" }}
          alt="slide"
        />

        {/* Next Button */}
        <Button
          variant="light"
          style={{
            width: 67,
            height: 134,
            borderBottomLeftRadius: 9999,
            borderTopLeftRadius: 9999,
            textAlign: "start",
            backgroundColor: "#fd0",
            position: "absolute",
            top: "50%",
            right: 15,
            transform: "translateY(-50%)",
            zIndex: 10, // div-dən üstdə olacaq
          }}
          onClick={next}
        >
          <img
            style={{ textAlign: "start", width: 28, height: 28 }}
            src={rightIcon}
            alt="right"
          />
        </Button>
      </Card>
    </div>
  );
};

export default SliderCard;
