import { Card, Image, Button, Group } from "@mantine/core";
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
      
      <Card className="position relative">
        {/* Prev button */}
        <Group>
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
            top: "51%",
            left: 15,
            transform: "translateY(-50%) rotate(180deg)",
          }}
          onClick={prev}
        >
          <img
            style={{ width: 28, height: 28 }}
            src={rightIcon}
            alt="left"
          />
        </Button>

        {/* Image */}
        <Image
          src={img}
          className="flex shadow-lg order-1"
          radius="20px"
          style={{ width: 1400, height: 795 }}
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
            top: "51%",
            right: 15,
            transform: "translateY(-50%)",
          }}
          onClick={next}
        >
          <img
            style={{ width: 28, height: 28 }}
            src={rightIcon}
            alt="right"
          />
        </Button>
</Group>
<Group>
  <div className="w-1/2 bg-blue-400"></div>


</Group>
      </Card>
    </div>
  );
};

export default SliderCard;
