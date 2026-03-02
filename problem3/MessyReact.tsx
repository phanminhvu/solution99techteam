import React, { useMemo } from "react";

interface WalletBalance {
  blockchain: "Osmosis" | "Ethereum" | "Arbitrum" | "Zilliqa" | "Neo" | string;
  currency: string;
  amount: number;
}

interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
  priority: number;
}

interface Props extends BoxProps {}

const PRIORITY_MAP: Record<string, number> = {
  Osmosis: 100,
  Ethereum: 50,
  Arbitrum: 30,
  Zilliqa: 20,
  Neo: 20,
};

const getPriority = (blockchain: string): number => PRIORITY_MAP[blockchain] ?? -99;

const WalletPage = (props: Props) => {
  const { children, ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  const formattedBalances = useMemo<FormattedWalletBalance[]>(() => {
    return balances
      .map((balance) => {
        const priority = getPriority(balance.blockchain);
        return {
          ...balance,
          priority,
          formatted: balance.amount.toFixed(2),
        };
      })
      .filter((balance) => balance.priority > -99 && balance.amount > 0)
      .sort((a, b) => b.priority - a.priority);
  }, [balances]);

  const rows = useMemo(
    () =>
      formattedBalances.map((balance) => {
        const price = prices[balance.currency] ?? 0;
        const usdValue = price * balance.amount;

        return (
          <WalletRow
            key={`${balance.blockchain}-${balance.currency}`}
            amount={balance.amount}
            usdValue={usdValue}
            formattedAmount={balance.formatted}
          />
        );
      }),
    [formattedBalances, prices]
  );

  return <div {...rest}>{rows}</div>;
};

export default WalletPage;