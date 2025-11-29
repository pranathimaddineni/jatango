import validate from '@ericblade/barcode-validator';
import Quagga, { QuaggaJSResultCallbackFunction } from '@ericblade/quagga2';
import { BoxProps, Flex } from '@jatango/design';
import { FC, useEffect, useRef, useState } from 'react';

const MAX_ERROR = 0.000000001;
const MIN_SCANS = 5;

type DecodedCode = {
  error?: number;
  code: number;
  start: number;
  end: number;
};

function median(arr: number[]) {
  arr.sort((a, b) => a - b);
  const half = Math.floor(arr.length / 2);
  if (arr.length % 2 === 1) return arr[half];
  return (arr[half - 1] + arr[half]) / 2;
}

function getMedianOfCodeErrors(decodedCodes: DecodedCode[]) {
  return median(decodedCodes.filter((x) => x.error !== undefined).map((x) => x.error!));
}

export type ScannerProps = BoxProps & {
  onScan?: (result: string) => void;
};

const Scanner: FC<ScannerProps> = ({ onScan, ...props }) => {
  const scannerRef = useRef<HTMLDivElement>(null);
  const [previousBarcode, setPreviousBarcode] = useState<string | null>(null);
  const [foundTimes, setFoundFoundTimes] = useState<number>(0);
  const [lastScanned, setLastScanned] = useState<number>(0);

  useEffect(() => {
    if (scannerRef?.current) {
      Quagga.init(
        {
          inputStream: {
            type: 'LiveStream',
            constraints: {
              width: 640,
              height: 720,
              facingMode: 'environment'
            },
            target: scannerRef.current
          },
          locator: {
            patchSize: 'large',
            halfSample: true
          },
          numOfWorkers: 4,
          decoder: { readers: ['code_128_reader', 'ean_reader'] },
          locate: true
        },
        (err) => {
          if (err) {
            console.error('Error starting Quagga:', err);
          } else {
            Quagga.start();
          }
        }
      );
    }
    return () => {
      Quagga.stop().then(() => {
        console.log('Quagga stopped');
      });
    };
  }, [scannerRef]);

  useEffect(() => {
    const onDetected: QuaggaJSResultCallbackFunction = (result) => {
      if (result.codeResult.code) {
        const medianError = getMedianOfCodeErrors(result.codeResult.decodedCodes);
        const barcode = result.codeResult.code;
        onScan?.(barcode);
        // if Quagga is at least MAX_ERROR certain that it read correctly, then accept the code if it is a valid previousBarcode.
        if (medianError < MAX_ERROR) {
          if (previousBarcode === barcode) {
            setFoundFoundTimes(foundTimes + 1);
          } else if (validate(barcode).valid) {
            setPreviousBarcode(barcode);
            setFoundFoundTimes(1);
          }

          if (Date.now() - lastScanned > 500 && previousBarcode && foundTimes >= MIN_SCANS) {
            setPreviousBarcode(null);
            setLastScanned(Date.now());
            onScan?.(barcode); // Invoke onScan with the detected barcode
          }
        }
      }
    };

    Quagga.onDetected(onDetected);
    return () => Quagga.offDetected(onDetected);
  }, [onScan, previousBarcode, foundTimes, lastScanned]);

  return <Flex alignItems="center" ref={scannerRef} {...props} />;
};

export default Scanner;
