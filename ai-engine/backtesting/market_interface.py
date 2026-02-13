"""Market interface for backtesting."""

from datetime import datetime
from typing import List, Dict, Any
import json


class MarketInterface:
    """
    Interface to fetch market metadata and historical data.
    
    Stub implementation returns deterministic fake data for testing.
    In production, this would connect to a real data provider (polygon.io, IQFeed, etc.)
    """
    
    def __init__(self, provider: str = "stub"):
        """
        Initialize market interface.
        
        Args:
            provider: Data provider name (default: "stub" for testing)
        """
        self.provider = provider
    
    def get_candles(
        self,
        symbol: str,
        timeframe: str,
        start: datetime,
        end: datetime,
    ) -> List[Dict[str, Any]]:
        """
        Fetch OHLCV candles for a symbol.
        
        Args:
            symbol: Trading symbol (e.g., "BTC", "AAPL")
            timeframe: Timeframe (e.g., "1h", "1d", "5m")
            start: Start datetime
            end: End datetime
            
        Returns:
            List of candle dicts with keys: timestamp, open, high, low, close, volume
        """
        if self.provider == "stub":
            return self._generate_stub_candles(symbol, timeframe, start, end)
        else:
            raise NotImplementedError(f"Provider '{self.provider}' not implemented")
    
    def get_indicators(
        self,
        symbol: str,
        timeframe: str,
        indicators: List[str],
        start: datetime,
        end: datetime,
    ) -> Dict[str, List[float]]:
        """
        Fetch pre-calculated indicators.
        
        Args:
            symbol: Trading symbol
            timeframe: Timeframe
            indicators: List of indicator names (e.g., ["RSI", "SMA", "EMA"])
            start: Start datetime
            end: End datetime
            
        Returns:
            Dict mapping indicator names to lists of values
        """
        if self.provider == "stub":
            return self._generate_stub_indicators(indicators, start, end)
        else:
            raise NotImplementedError(f"Provider '{self.provider}' not implemented")
    
    @staticmethod
    def _generate_stub_candles(
        symbol: str,
        timeframe: str,
        start: datetime,
        end: datetime,
    ) -> List[Dict[str, Any]]:
        """Generate deterministic fake candles for testing."""
        candles = []
        current = start
        
        # Generate 5 sample candles
        base_price = 50000 if symbol == "BTC" else 100
        
        for i in range(5):
            candle = {
                "timestamp": current,
                "open": base_price + (i * 100),
                "high": base_price + (i * 100) + 200,
                "low": base_price + (i * 100) - 100,
                "close": base_price + (i * 100) + 150,
                "volume": 1000000 + (i * 100000),
            }
            candles.append(candle)
        
        return candles
    
    @staticmethod
    def _generate_stub_indicators(
        indicators: List[str],
        start: datetime,
        end: datetime,
    ) -> Dict[str, List[float]]:
        """Generate deterministic fake indicator values for testing."""
        result = {}
        
        for indicator in indicators:
            if indicator == "RSI":
                result["RSI"] = [45.5, 50.2, 48.9, 52.1, 49.8]
            elif indicator == "SMA":
                result["SMA"] = [50100, 50200, 50300, 50400, 50500]
            elif indicator == "EMA":
                result["EMA"] = [50150, 50250, 50350, 50450, 50550]
            elif indicator == "MACD":
                result["MACD"] = [100, 150, 120, 180, 140]
            elif indicator == "Volume":
                result["Volume"] = [1000000, 1100000, 1200000, 1300000, 1400000]
            else:
                result[indicator] = [i * 10 for i in range(5)]
        
        return result
