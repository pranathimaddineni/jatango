import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetProps,
  BottomSheetTitle,
  Paragraph
} from "@jatango/design";
import { Close } from "@jatango/icons";
import React, { useState } from "react";

export type InfoSheetProps = BottomSheetProps;

const InfoSheet: React.FC<InfoSheetProps> = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const onClose = () => {
    setIsOpen(false);
  };

  return (
    <div>
      <BottomSheet isOpen={isOpen} onClose={onClose}>
        <BottomSheetContent
          height="calc(100% - 1rem)"
          style={{ maxHeight: "222px", overflow: "hidden" }}
          bg="white"
          overflow="hidden"
          autoFocus={false}
        >
          <BottomSheetHeader>
            <BottomSheetCloseButton onPress={onClose}>
              <Close color="black" />
            </BottomSheetCloseButton>
            <BottomSheetTitle marginLeft={-10} color="black">
              Scanning Products
            </BottomSheetTitle>
          </BottomSheetHeader>
          <BottomSheetBody
            style={{
              fontFamily: "Inter",
              fontSize: "14px",
              fontWeight: 400,
              lineHeight: "21px",
              letterSpacing: "0em",
              textAlign: "center"
            }}
          >
            <Paragraph fontSize="14px" textAlign="center" marginBottom={"32px"}>
              Hold product barcode in front of camera to position the barcode inside the white frame above. Once focused, the barcode will automatically be scanned.
            </Paragraph>
            <Paragraph fontSize="14px" textAlign="center">
              For assistance, see a store clerk
            </Paragraph>
            <Paragraph fontSize="14px" textAlign="center">
              {" "}
              or call <a href="tel:+14405545304">(440) 554-5304</a>.
            </Paragraph>
          </BottomSheetBody>
        </BottomSheetContent>
      </BottomSheet>
    </div>
  );
};

export default InfoSheet;
