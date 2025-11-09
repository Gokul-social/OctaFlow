# Wallet Connection Troubleshooting Guide

## 🔍 Common Issues and Solutions

### Issue: "Not installed" message for all wallets

**Problem:** All wallet options show "(Not installed)" in the dropdown.

**Solutions:**

1. **Install a Wallet Extension**
   - The most common solution is to install a wallet browser extension
   - Recommended: [MetaMask](https://metamask.io/download/)
   - Alternatives: [Coinbase Wallet](https://www.coinbase.com/wallet) or [Brave Wallet](https://brave.com/wallet/)

2. **After Installing:**
   - Refresh the browser page (F5 or Cmd/Ctrl + R)
   - Make sure the wallet extension is enabled in your browser
   - Unlock your wallet if it's locked

3. **Check Browser Compatibility:**
   - MetaMask works on Chrome, Firefox, Brave, Edge, and Opera
   - Make sure you're using a supported browser

### Issue: Wallet installed but still shows "Not installed"

**Solutions:**

1. **Refresh the Page**
   - After installing a wallet, you must refresh the page
   - The app detects wallets on page load

2. **Check Wallet Status**
   - Make sure the wallet extension is enabled in your browser
   - Check browser extension settings
   - Try disabling and re-enabling the extension

3. **Browser Console Errors**
   - Open browser DevTools (F12)
   - Check the Console tab for errors
   - Look for wallet-related error messages

### Issue: Connection fails or times out

**Solutions:**

1. **Check Wallet Status**
   - Make sure your wallet is unlocked
   - Check that you're on the correct network
   - Verify you have internet connection

2. **Try Different Wallet**
   - If MetaMask doesn't work, try Coinbase Wallet
   - Or try the "Injected" option if available

3. **Clear Browser Cache**
   - Clear browser cache and cookies
   - Try in an incognito/private window
   - Restart the browser

### Issue: "User rejected the request" error

**Problem:** You clicked "Reject" in the wallet popup.

**Solution:**
- Click "Connect Wallet" again
- This time, click "Approve" or "Connect" in the wallet popup
- Make sure you're approving the correct request

### Issue: Wrong network/chain

**Problem:** Connected but on the wrong blockchain network.

**Solutions:**

1. **Switch Network in Wallet**
   - Open your wallet extension
   - Switch to Ethereum Mainnet, Polygon, Arbitrum, or Sepolia
   - The app supports these networks

2. **Add Network if Missing**
   - If the network isn't in your wallet, add it manually
   - Network details are available in wallet documentation

## 🚀 Quick Setup Guide

### Step 1: Install MetaMask (Recommended)

1. Go to [metamask.io/download](https://metamask.io/download/)
2. Click "Install MetaMask for [Your Browser]"
3. Follow the installation instructions
4. Create a new wallet or import an existing one
5. **Important:** Save your seed phrase securely

### Step 2: Connect to OctaFlow

1. Open the OctaFlow application
2. Click "Connect Wallet" in the top right
3. Select "MetaMask" from the dropdown
4. Approve the connection in the MetaMask popup
5. Your wallet address should now appear in the navbar

### Step 3: Verify Connection

- You should see your wallet address (e.g., `0x1234...5678`) in the navbar
- Click on it to see options:
  - Copy Address
  - View on Explorer
  - Disconnect

## 🔧 Advanced Troubleshooting

### Check Wallet Detection

Open browser console (F12) and run:
```javascript
// Check if ethereum is available
console.log(window.ethereum);

// Check if MetaMask is installed
console.log(window.ethereum?.isMetaMask);
```

### Manual Connection Test

1. Open browser DevTools (F12)
2. Go to Console tab
3. Try to detect wallet:
   ```javascript
   if (window.ethereum) {
     console.log("Wallet detected:", window.ethereum);
   } else {
     console.log("No wallet detected");
   }
   ```

### Reset Wallet Connection

1. Disconnect wallet in OctaFlow (click address → Disconnect)
2. Clear browser cache
3. Refresh the page
4. Try connecting again

## 📱 Mobile Wallets

If you're using a mobile wallet:

1. **WalletConnect** (requires setup):
   - Get a Project ID from [cloud.walletconnect.com](https://cloud.walletconnect.com)
   - Add `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` to `.env.local`
   - Restart the development server
   - WalletConnect option will appear in the dropdown

2. **Mobile Browser Wallets:**
   - Use WalletConnect option
   - Scan QR code with your mobile wallet
   - Approve connection on mobile device

## 🆘 Still Having Issues?

1. **Check Browser Console:**
   - Open DevTools (F12)
   - Look for error messages
   - Share error details for debugging

2. **Verify Wallet Installation:**
   - Make sure wallet extension is installed and enabled
   - Check wallet is unlocked
   - Verify wallet is on a supported network

3. **Try Different Browser:**
   - Some browsers have better wallet support
   - Try Chrome or Brave for best compatibility

4. **Check Network:**
   - Make sure you have internet connection
   - Try disabling VPN if using one
   - Check firewall settings

## 📚 Resources

- [MetaMask Documentation](https://docs.metamask.io/)
- [Coinbase Wallet Documentation](https://docs.cloud.coinbase.com/wallet-sdk/docs)
- [Wagmi Documentation](https://wagmi.sh/)
- [WalletConnect Documentation](https://docs.walletconnect.com/)

## 💡 Tips

- **Always verify** you're connecting to the correct application
- **Never share** your private keys or seed phrase
- **Use test networks** (Sepolia) for testing
- **Keep wallets updated** to the latest version
- **Use hardware wallets** for large amounts of crypto


