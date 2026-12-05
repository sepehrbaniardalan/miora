"use client"

import SearchBar from '../components/ui/searchInput'
import ProductCard from '../components/ui/prodCard'
import CartItemCard from '../components/ui/productNumber'
import Button from '../components/ui/button'
import OtpInput from '../components/ui/enterCode'
import SimpleButton from '../components/ui/simpleButton/page'
import Toggle from '../components/ui/toggle'
export default function Usage() {
  return (
    <div>
      <ProductCard></ProductCard>
      <SearchBar variant="light" />
      <SearchBar variant="dark" />
      <br />
      <CartItemCard></CartItemCard>
      <br />
      <Button variant="filled" size="sm" />
      <Button variant="outline" size="md" selected />
      <Button variant="ghost" size="lg" disabled />
      <br />
      <OtpInput />
      <OtpInput status="error" />
      <OtpInput status="success" />
      <br />
      <SimpleButton variant="filled" size="sm" />
      <SimpleButton variant="outline" size="md" selected />
      <SimpleButton variant="ghost" size="lg" disabled />
      <SimpleButton label="پسندیدن" />
      <br />
      <Toggle />
      <Toggle size="sm" defaultChecked />
      <Toggle />
    </div>
  )
}